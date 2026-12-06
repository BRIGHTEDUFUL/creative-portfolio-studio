import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ASSETS } from "@/data/portfolio";

describe("Self-hosted portfolio assets", () => {
  it("ships every displayed photo as a real file in the assets directory", () => {
    for (const photo of [ASSETS.heroPortrait, ASSETS.aboutPortrait, ASSETS.patioPortrait]) {
      expect(photo.startsWith("/assets/images/")).toBe(true);
      const contents = readFileSync(resolve("public", photo.slice(1)));
      expect(contents.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    }
  });

  it("ships the downloadable CV as a local PDF, not a hosted pointer", () => {
    expect(ASSETS.resumePdf).toBe("/assets/documents/bright-eduful-cv.pdf");
    const file = resolve("public", ASSETS.resumePdf.slice(1));
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file).subarray(0, 5).toString()).toBe("%PDF-");
  });
});