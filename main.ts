import { mkdirSync, writeFileSync } from 'node:fs';

const review =
  "Four billion years of tides, and the lights still blink like nobody's home. Lovely planet, terrible tenants. Three stars.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', review);
