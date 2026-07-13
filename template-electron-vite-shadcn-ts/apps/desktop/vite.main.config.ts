import { defineConfig } from "vite-plus"

// Inject CommonJS globals (require, __filename, __dirname) into the ESM main
// bundle so any bundled CommonJS dependency that references them keeps working.
const ESM_SHIMS = [
  `import { createRequire as __createRequire } from "node:module";`,
  `import { fileURLToPath as __fileURLToPath } from "node:url";`,
  `import { dirname as __dirnameFrom } from "node:path";`,
  `const require = __createRequire(import.meta.url);`,
  `const __filename = __fileURLToPath(import.meta.url);`,
  `const __dirname = __dirnameFrom(__filename);`
].join(" ")

export default defineConfig({
  build: {
    lib: {
      entry: "src/main/index.ts",
      fileName: () => "[name].js",
      formats: ["es"]
    },
    rolldownOptions: {
      output: {
        banner: ESM_SHIMS
      }
    }
  },
  resolve: {
    tsconfigPaths: true
  }
})
