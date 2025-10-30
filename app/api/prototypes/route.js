import { getAll, saveAll } from '@/lib/db'
function checkAuth(req){const key=process.env.ADMIN_KEY;const got=req.headers.get('x-admin-key');return key&&got&&key===got}
export async function GET(){const data=await getAll();return Response.json(data.prototypes||[])}
export async function PUT(req){if(!checkAuth(req))return new Response('Unauthorized',{status:401});const body=await req.json();const data=await getAll();data.prototypes=body;await saveAll(data);return Response.json({ok:true})}
