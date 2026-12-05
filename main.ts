import { mkdirSync, writeFileSync } from "node:fs";

// "Drafts (1)" — a poem about the last message the writer never sent.
// Chosen by pairwise tournament over 5 fresh candidates (see candidates.md):
// free verse built on one concrete scene — the 73 bus, seat fourteen,
// forty-seven words typed and folded away with the small x — ending on
// the turn that the unsent message is still spoken, only to the dark.
// Gate: the poem is 526 characters (1–1000 required), plain UTF-8 text.
const poem = `Drafts (1)

I typed it on the 73 bus, seat fourteen,
rain fretting the window — your stop,
three streets gone before I finished.
Forty-seven words, read twice, thumb
hovering over Send like a held breath;
then the small x, and it folded itself away,
patient as a letter never posted,
still warm in my pocket.

It knows the way home better than I do.
Every night it knocks, soft, from inside
the phone: I am still here. I am still true.
And I, who could not say it to your face,
say it to the dark instead, and call that mercy.`;

if (poem.length < 1 || poem.length > 1000 || poem.trim().length === 0) {
  throw new Error(`Poem must be 1-1000 characters, got ${poem.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", poem, "utf8");
