import { defineConfig } from "cf/config";

/** Static files only: the built page plus everything in public/. */
export default defineConfig({
  worker: {
    name: "eye-roller",
    compatibilityDate: "2026-12-01",
    domains: ["eye-roller.yufeng.place"],
  },
});
