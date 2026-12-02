import { checkoutState } from "@/lib/payments";

const rowsOf = (page) => page?.items ?? page ?? [];

/** How long one guest's open checkout holds an individual item. */
export const CHECKOUT_WINDOW_MS = 24 * 60 * 60 * 1000;

/** After this a purchase the provider never settled is treated as gone. */
const ABANDONED_MS = 7 * 24 * 60 * 60 * 1000;

/** A checkout just opened has not reached the provider yet. Give it this long. */
const MISSING_MS = 60 * 60 * 1000;

const age = (row) => Date.now() - new Date(row.created_date).getTime();

export const openedRecently = (row) => {
  const opened = age(row);
  return Number.isFinite(opened) && opened < CHECKOUT_WINDOW_MS;
};

/**
 * Marks one contribution paid and, when it bought a whole item, takes that item.
 * Running it twice grants nothing the second time.
 */
const grant = async (service, row) => {
  await service.entities.Contribution.update(row.id, {
    status: "paid",
    paid_at: new Date().toISOString(),
  });

  if (row.kind !== "individual") return;

  const taken = rowsOf(await service.entities.Claim.filter({ item_id: row.item_id }, { limit: 1 }));
  if (taken.length) return;

  await service.entities.Claim.create({
    chapter_id: row.chapter_id,
    item_id: row.item_id,
    guest_id: row.guest_id,
    display_name: row.display_name || "",
    claimed_at: new Date().toISOString(),
  });

  // The money is in, so the item is no longer just approved: it is given.
  const item = await service.entities.Item.get(row.item_id).catch((error) => {
    if (error?.status === 404) return null;
    throw error;
  });
  if (item && item.status !== "given") {
    await service.entities.Item.update(item.id, { status: "given" });
  }
};

/**
 * Only the provider's answer counts. A checkout left open stays pending until
 * its window closes; one that never reached the provider is closed right away.
 */
const settle = async (service, rows) => {
  let settled = 0;

  for (const row of rows) {
    if (row.status !== "pending") continue;

    const state = await checkoutState(service, row.payment_reference);

    if (state === "paid") {
      await grant(service, row);
      settled += 1;
      continue;
    }

    // No purchase at all means nothing was taken, once the checkout has had
    // time to reach the provider. One the provider still has open gets a week.
    const expired = state === "none" ? age(row) > MISSING_MS : age(row) > ABANDONED_MS;
    if (expired) {
      await service.entities.Contribution.update(row.id, { status: "failed" });
    }
  }

  return settled;
};

/** One guest's own open checkouts, asked about when their page opens. */
export const settleGuestContributions = async (service, guestId) => {
  const page = await service.entities.Contribution.filter(
    { guest_id: guestId, status: "pending" },
    { limit: 10 },
  );
  return settle(service, rowsOf(page));
};

/** Every open checkout, for the payment event that arrives whether or not the guest came back. */
export const sweepPendingContributions = async (service) => {
  const page = await service.entities.Contribution.filter(
    { status: "pending" },
    { sort: "created_date", limit: 100 },
  );
  return settle(service, rowsOf(page));
};