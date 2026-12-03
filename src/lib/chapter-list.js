/**
 * A chapter is a short list, not a fixed count. Five is enough to hold one,
 * nine is the ceiling. Past nine it stops being a list and becomes a wish list.
 */
export const LIST_MIN = 5;
export const LIST_MAX = 9;

/** What an item does for the person. The mix is guidance, never a gate. */
export const ITEM_KINDS = [
  { value: "carries", label: "Carries the chapter" },
  { value: "relief", label: "Takes something off their plate" },
  { value: "ongoing", label: "Keeps going after it arrives" },
];

export const KIND_LABEL = {
  carries: "Carries",
  relief: "Relief",
  ongoing: "Ongoing",
};

export const kindOf = (item) => (KIND_LABEL[item?.kind] ? item.kind : "carries");

/** What the list is made of, and where it falls short. */
export function readMix(items = []) {
  const counts = { carries: 0, relief: 0, ongoing: 0 };
  items.forEach((item) => {
    counts[kindOf(item)] += 1;
  });

  const notes = [];
  if (items.length < LIST_MIN) notes.push(`A chapter needs at least ${LIST_MIN}.`);
  if (!counts.carries) notes.push("Nothing carries the chapter yet.");
  if (!counts.relief) notes.push("Nothing takes a chore off their plate.");
  if (counts.ongoing > 1) notes.push("More than one item keeps going. One is enough.");
  if (items.length > LIST_MAX) notes.push(`${LIST_MAX} is the ceiling. Past that it is a wish list.`);

  return { ...counts, total: items.length, notes };
}