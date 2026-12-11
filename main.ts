import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

function resolveBotDirectory(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return resolve(fromEnv);
  }
  return process.cwd();
}

function resolveOutputDirectory(botDirectory: string): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return resolve(fromEnv);
  }
  return join(botDirectory, "out");
}

function main(): void {
  const botDirectory = resolveBotDirectory();
  const outputDirectory = resolveOutputDirectory(botDirectory);

  if (!existsSync(outputDirectory)) {
    mkdirSync(outputDirectory, { recursive: true });
  }

  const sourcePath = join(botDirectory, "POSTS.json");
  const payload = readFileSync(sourcePath);

  const destinationPath = join(outputDirectory, "POSTS.json");
  writeFileSync(destinationPath, payload);
}

main();
