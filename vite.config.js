import { defineConfig, loadEnv } from "vite";

import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const auth = Buffer.from(`${env.IMAGEKIT_PRIVATE_KEY}:`).toString("base64");

  const res = await fetch(
    "https://api.imagekit.io/v1/files?path=portfolio/Certificates&fileType=image&sort=ASC_CREATED",
    { headers: { Authorization: `Basic ${auth}` } },
  );
  if (!res.ok) throw new Error(`ImageKit error ${res.status}`);
  const files = (await res.json()).map(({ name, url }) => ({ name, url }));

  return {
    base: "/CodeCanvas/",
    plugins: [tailwindcss(), react()],
    assetsInclude: ["**/*.glb"],
    define: { __CERTIFICATES__: JSON.stringify(files) },
  };
});
