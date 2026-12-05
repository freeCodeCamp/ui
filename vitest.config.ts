import { defineConfig } from "vitest/config";

export default defineConfig({
	resolve: {
		conditions: ["import", "module", "browser", "default"],
		extensions: [".js", ".ts", ".jsx", ".tsx", ".json"],
	},
	test: {
		globals: true,
		environment: "jsdom",
		setupFiles: ["./vitest-setup.ts"],
		css: {
			modules: {
				classNameStrategy: "non-scoped",
			},
		},
	},
});
