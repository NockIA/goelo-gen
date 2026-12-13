import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build autonome : l'image Docker n'embarque que les fichiers utiles au serveur
  output: "standalone",
};

export default nextConfig;
