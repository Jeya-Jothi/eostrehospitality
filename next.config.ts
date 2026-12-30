import type { NextConfig } from "next";
const config: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "www.eostrehospitality.com" }] },
};
export default config;
