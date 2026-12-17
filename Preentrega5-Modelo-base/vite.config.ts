import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  resolve: {
    alias: {
      //Configurá el alias @ para que represente la carpeta src.
      // Pista: podés usar fileURLToPath(new URL("./src", import.meta.url)).
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  }
});
