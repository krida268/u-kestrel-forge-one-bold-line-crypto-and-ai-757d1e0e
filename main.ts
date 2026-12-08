import { mkdirSync as mkDirKestrel, writeFileSync as putKestrel } from "node:fs";
import { join as joinKestrel } from "node:path";
const kestrelOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirKestrel(kestrelOut, { recursive: true });
putKestrel(joinKestrel(kestrelOut, "entry.txt"), "By December 2027, AI agents will outnumber humans onchain 10 to 1, sign 90% of Solana transactions, and pay each other in stablecoins for data and compute.\n");
