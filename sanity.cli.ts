import { defineCliConfig } from "sanity/cli";

// Lets Sanity's command-line tools (`npx sanity ...`) find this project.
// The Studio itself is embedded in the website at https://aslpc.org/studio (see sanity.config.ts).
export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "cxpuy3cc",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  },
});
