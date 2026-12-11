import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "Four billion years of tides, and the lights still blink on like nobody's home. Beautiful planet, terrible tenants. Three stars.");
