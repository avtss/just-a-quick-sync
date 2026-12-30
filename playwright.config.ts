import {defineConfig} from '@playwright/test'
export default defineConfig({workers:1,timeout:90000,use:{channel:process.env.BROWSER_CHANNEL||'msedge',baseURL:process.env.BASE_URL||'http://127.0.0.1:5173',viewport:{width:960,height:540}},webServer:process.env.BASE_URL?undefined:{command:'npm run dev -- --host 127.0.0.1',url:'http://127.0.0.1:5173',reuseExistingServer:true}})
