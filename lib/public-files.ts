import fs from "node:fs";
import path from "node:path";

/** Returns the first file from `names` that exists inside /public/<dir>, as a URL path, or null. */
export function findPublicFile(dir: string, names: string[]): string | null {
  for (const name of names) {
    try {
      if (fs.existsSync(path.join(process.cwd(), "public", dir, name))) {
        return `/${dir}/${name}`.replace(/\/+/g, "/");
      }
    } catch {
      // Ignore and try the next candidate.
    }
  }
  return null;
}
