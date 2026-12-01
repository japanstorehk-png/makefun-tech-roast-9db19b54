import * as fs from 'fs/promises';
import * as path from 'path';

async function main() {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  const filePath = path.join(outputDir, 'entry.txt');

  // Create output directory if needed
  try {
    await fs.mkdir(outputDir, { recursive: true });
  } catch {}

  // Write the roast line
  const roastLine = "Cloud storage: where your data goes to lose its metadata.";
  await fs.writeFile(filePath, roastLine);
}

await main();