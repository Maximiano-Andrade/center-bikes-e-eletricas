import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Libera o endereço de portas encaminhadas do GitHub Codespaces no `next dev`.
  // Sem isso, os scripts são bloqueados e botões (como a escolha de cor) não respondem.
  allowedDevOrigins: ["*.app.github.dev"],
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
