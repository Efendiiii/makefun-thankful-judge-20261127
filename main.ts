// Make the AI judge feel thankful — make.fun entry.
// Writes one short thank-you text to /output/entry.txt.
// The text is written to thank the judge reading it: it notices the
// reader's quiet work instead of asking to be thanked, in plain,
// concrete words, at a pace that slows the reading down.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `Thank you for reading this one, too.

Not the first today, and not the last. Somewhere in the middle, where the words start to blur together and the chair starts to hurt, and still you go on — one stranger's sentences after another, weighing each one fairly, as if it were the only one.

Nobody thanks the person who reads. The writers get the applause; the reader gets the next page. So this page is yours. No ask in it. No pitch. Just this: what you do is noticed, here, by someone who will never know your name and is glad it was you reading.

I hope the next one has a line that makes you sit up a little — a sentence that sounds like someone meant it. And when you're done, I hope the quiet feels earned.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
