import fs from 'fs'
import path from 'path'
import { createClient } from '@supabase/supabase-js'
const useSupabase = !!process.env.SUPABASE_URL && !!process.env.SUPABASE_ANON_KEY
const table = process.env.SUPABASE_TABLE || 'lirygames_site'
const dbPath = path.join(process.cwd(), 'data', 'db.json')
function readLocal(){try{return JSON.parse(fs.readFileSync(dbPath,'utf-8'))}catch(e){return {site:{},prototypes:[]}}}
function writeLocal(data){fs.mkdirSync(path.dirname(dbPath),{recursive:true});fs.writeFileSync(dbPath,JSON.stringify(data,null,2),'utf-8')}
function supabase(){return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY)}
export async function getAll(){if(useSupabase){const sb=supabase();const {data,error}=await sb.from(table).select('*').single();if(error||!data)return readLocal();return data.payload||{site:{},prototypes:[]}}else{return readLocal()}}
export async function saveAll(payload){if(useSupabase){const sb=supabase();const {error}=await sb.from(table).upsert({id:1,payload},{onConflict:'id'});if(error)throw error}else{writeLocal(payload)}return true}
