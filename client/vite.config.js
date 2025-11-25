import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
      vue(),
          vuetify({ autoImport: true }),
            ],
              server: {
                  host: true,  
                      port: 5173,
                          proxy: {
                                // PROXY CONFIGURATION:
                                      // Any request starting with /api goes to the backend at localhost:3000
                                            '/api': {
                                                    target: 'http://localhost:3000',
                                                            changeOrigin: true,
                                                                    secure: false,
                                                                          }
                                                                              }
                                                                                }
                                                                                })
                                                                                