import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
	plugins: [
		// 🔹 Звичайний React для твого коду
		react({
			babel: {
				plugins: [["babel-plugin-react-compiler"]],
			},
			include: ["src/**/*.{js,jsx,ts,tsx}"],
		}),

		// 🔹 Додатковий React-плагін ТІЛЬКИ для DevLink `.js`
		react({
			babel: {
				presets: ["@babel/preset-react"], // розпізнає JSX
			},
			include: ["devlink/**/*.js"], // 👈 важливо!
		}),
	],

	resolve: {
		alias: {
			"@devlink": path.resolve(__dirname, "devlink"),
		},
	},
});
