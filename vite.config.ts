import { defineConfig } from 'vite'

import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import babel from '@rolldown/plugin-babel'
import svgr from 'vite-plugin-svgr'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import { imagetools } from 'vite-imagetools'
import { qrcode } from "vite-plugin-qrcode"
// import { viteSingleFile } from "vite-plugin-singlefile"

// https://vite.dev/config/
export default defineConfig({
	resolve : {
		tsconfigPaths : true,
	},
	build : {
		minify : "terser",
		cssMinify : "lightningcss",
		terserOptions : {
			maxWorkers : 16,
			mangle : true,
			compress : {
				passes : 4,
				dead_code : true,
				drop_console : false,
				unused : true,
				inline : true,
			},
			format : {
				comments : false,
				beautify : false,
			},
		},
	},
	
	plugins: [
		qrcode({
			filter: (url) => !url.startsWith("http://192.168.136.1:")
		}),
		imagetools({
			defaultDirectives: (url) => {
				if (url.pathname.match(/\.(png|jpe?g)$/i)) {
					return new URLSearchParams({
						format: "webp",
						quality : "80"
					})
				}
				return new URLSearchParams()
			},
			removeMetadata : true,
		}),
		ViteImageOptimizer({
			webp : {
				effort : 6,
				quality : 80,
				alphaQuality : 100,
				smartSubsample : true,
				smartDeblock : true,
			},
			svg: {
				multipass: true,
				plugins: [
					"preset-default",
					"removeDimensions",
					"removeXMLNS",
					'cleanupAttrs',
				],
			},
		}),
		react(),
		babel({
			comments : true,
			compact : true,
			generatorOpts : {
				compact : true,
				minified : true
			},
			presets: [
				reactCompilerPreset()
			]
		}),
		tailwindcss({
			optimize : {
				minify : true
			}
		}),
		svgr(),
		// viteSingleFilqe(),
	],

	base : '/portfolio/',
	appType : "spa",
	preview : {
		// open : true,
		port : 4173,
	},
	server : {
		// open : true,
		port : 5173,
	}
})
