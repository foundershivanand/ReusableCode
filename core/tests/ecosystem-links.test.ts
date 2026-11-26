import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const CANONICAL_URLS = [
  "https://project-manage-z6u.pages.dev/",
  "https://reusable-dpy.pages.dev/",
  "https://launchpilot.foundershivanand.workers.dev/",
  "https://finder-d17.pages.dev/",
  "https://skillforge-i9b.pages.dev/",
  "https://content-os.foundershivanand.workers.dev/",
  "https://second-brain-web-d8x.pages.dev/",
  "https://setup-factory.pages.dev/",
  "https://mentor-api.foundershivanand.workers.dev/",
];

describe("ReusableCode Ecosystem Links", () => {
  it("site/index.html contains all 9 canonical URLs and renders the 8 external hubs in the modal", () => {
    const html = fs.readFileSync(path.resolve(__dirname, "../../site/index.html"), "utf-8");
    for (const url of CANONICAL_URLS) {
      expect(html).toContain(url);
    }
    const modalSection = html.split('id="ecosystemModal"')[1]?.split("<!-- Toast Notification -->")[0] ?? "";
    expect(modalSection).not.toContain("https://reusable-dpy.pages.dev/");
    for (const url of CANONICAL_URLS.filter((u) => u !== "https://reusable-dpy.pages.dev/")) {
      expect(modalSection).toContain(url);
    }
  });

  it("worker/src/index.ts contains all 9 canonical URLs", () => {
    const workerSrc = fs.readFileSync(path.resolve(__dirname, "../../worker/src/index.ts"), "utf-8");
    for (const url of CANONICAL_URLS) {
      expect(workerSrc).toContain(url);
    }
  });
});
