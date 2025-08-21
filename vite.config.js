import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
function fixReactLeafletMarkerCluster() {
    return {
        name: "fix-react-leaflet-markercluster",
        resolveId(source) {
            if (source === "react-leaflet-markercluster/dist/styles.min.css") {
                return source;
            }
            return null;
        },
        load(id) {
            if (id === "react-leaflet-markercluster/dist/styles.min.css") {
                // Provide minimal CSS content or import from node_modules
                return `@import "react-leaflet-markercluster/styles.min.css";`;
            }
            return null;
        },
    };
}
export default defineConfig({
    plugins: [
        react(),
        runtimeErrorOverlay(),
        fixReactLeafletMarkerCluster(),
        ...(process.env.NODE_ENV !== "production" &&
            process.env.REPL_ID !== undefined
            ? [
                await import("@replit/vite-plugin-cartographer").then((m) => m.cartographer()),
            ]
            : []),
    ],
    resolve: {
        alias: {
            "@": path.resolve(import.meta.dirname, "client", "src"),
            "@shared": path.resolve(import.meta.dirname, "shared"),
            "@assets": path.resolve(import.meta.dirname, "attached_assets"),
            "react-leaflet-markercluster/dist/styles.min.css": path.resolve(import.meta.dirname, "node_modules", "react-leaflet-markercluster", "dist", "styles.min.css"),
        },
    },
    root: path.resolve(import.meta.dirname, "client"),
    build: {
        outDir: path.resolve(import.meta.dirname, "dist/public"),
        emptyOutDir: true,
    },
    server: {
        fs: {
            strict: true,
            deny: ["**/.*"],
        },
    },
});
