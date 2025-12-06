import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js'
import tailwindcss from '@tailwindcss/vite';
import path from "path";
import dotenv from 'dotenv'
import { AppletId } from './src/appletId'

export default defineConfig(async ({ mode }) => {

    let proxy = undefined
    if (mode === 'development') {
        const serverEnv = dotenv.config({ processEnv: {}, path: '../server/.env' }).parsed
        const serverHost = serverEnv?.['HOST'] ?? 'localhost'
        const serverPort = 3005;
        if (!Number.isNaN(serverPort) && serverPort > 0 && serverPort < 65535) {
            proxy = {
                '^/api(/|$).*': {
                    target: `http://${serverHost}:${serverPort}`,
                    changeOrigin: true
                }
            }
        }
    }

    dotenv.config()

    return {
        plugins: [tailwindcss(), cssInjectedByJsPlugin(), react()],
        resolve: {
            alias: {
                "@": path.resolve(__dirname, "src"),
            },
        },
        server: {
            port: 5173,
            open: true,
            proxy
        },
        preview: {
            port: 5173,
            strictPort: true,
        },
        define: {
            'process.env': {} // <== HATA BURADAN ÇÖZÜLÜR
        },
        build: {
            // outDir: '../../../../emploid.ai/web/public/applets',
            outDir: '../server/applet',
            minify: false,
            sourcemap: true,
            lib: {
                entry: './src/main.tsx',
                name: AppletId,
                fileName: () => AppletId + '.js',
                formats: ['iife']
            },
            rollupOptions: {
                external: [
                    'react',
                    'react-dom',
                    'react/jsx-runtime',
                    'react-dom/client',
                    '@mui/material',
                    '@mui/system',
                    '@mui/icons-material',
                    '@emotion/react',
                    //'@emotion/styled',
                    '@emotion/cache',
                    '@appconda/react'
                ],
                output: {
                    globals: {
                        react: 'React',
                        'react-dom': 'ReactDOM',
                        'react/jsx-runtime': 'jsxRuntime',
                        'react-dom/client': 'ReactDOMClient',
                        '@mui/material': 'MaterialUI',
                        '@mui/system': 'MaterialUISystem',
                        '@mui/icons-material': 'MaterialUIIcons',
                        '@emotion/react': 'EmotionReact',
                        //'@emotion/styled': 'EmotionStyled',
                        '@emotion/cache': 'EmotionCache',
                        '@appconda/react': 'AppcondaReact'
                    }
                }
            }
        }
    }
})

