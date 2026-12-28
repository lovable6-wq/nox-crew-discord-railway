import 'dotenv/config';
import { z } from 'zod';
const schema=z.object({
 DISCORD_TOKEN:z.string().min(30), DISCORD_CLIENT_ID:z.string().min(10),
 DISCORD_GUILD_ID:z.string().default('1587227801264726029'),
 DATABASE_URL:z.string().url(), OWNER_ROLE_ID:z.string().default('1587228112741994668'),
 OWNER_IDS:z.string().default(''), TIMEZONE:z.string().default('America/Mexico_City'),
 LOG_LEVEL:z.enum(['fatal','error','warn','info','debug','trace','silent']).default('info'),
 NODE_ENV:z.enum(['development','production','test']).default('production'), PORT:z.coerce.number().int().positive().default(3000)
});
const parsed=schema.safeParse(process.env);
if(!parsed.success){console.error('Variables de entorno inválidas:',parsed.error.flatten().fieldErrors);process.exit(1);}
export const env=parsed.data;
export const ownerIds=new Set(env.OWNER_IDS.split(',').map(x=>x.trim()).filter(Boolean));
