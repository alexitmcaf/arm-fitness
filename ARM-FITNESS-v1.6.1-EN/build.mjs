import {writeFileSync} from 'node:fs'
const {SUPABASE_URL:url,SUPABASE_PUBLISHABLE_KEY:key}=process.env
if(!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url)||!key?.startsWith('sb_publishable_'))throw Error('Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY')
writeFileSync('public/config.js','window.cloudConfig='+JSON.stringify({url:url.replace(/\/$/,''),key}))
