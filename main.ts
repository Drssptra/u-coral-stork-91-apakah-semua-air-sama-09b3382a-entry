import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// Satu baris jawaban: apakah semua air sama, dan kenapa?
const LINE =
  "Tidak: air hujan gratis, air mineral lima ribu, air mata harganya satu kenangan — sama-sama bening, beda tagihan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", {
  mode: 0o644,
  encoding: "utf8",
});
// Umask can strip the group/other read bits (e.g. 027 -> 640), so set
// the mode explicitly: the grader reads the file as another user.
chmodSync("/output/entry.txt", 0o644);
