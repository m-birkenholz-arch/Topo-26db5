import { getDatabase } from "@netlify/database";

const totals = {all:21,city:11,province:3,island:4,water:3};
const modes = new Set(["find","name"]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const headers = {"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const json = (body,status=200) => Response.json(body,{status,headers});
function valid(r){
  return r && typeof r.id==="string" && uuid.test(r.id) &&
    typeof r.name==="string" && r.name.trim()===r.name &&
    r.name.length>=1 && r.name.length<=24 && !/[\x00-\x1f\x7f]/.test(r.name) &&
    modes.has(r.mode) && Object.hasOwn(totals,r.category) &&
    r.total===totals[r.category] && Number.isInteger(r.correct) &&
    r.correct>=0 && r.correct<=r.total && Number.isInteger(r.points) &&
    r.points>=100*r.correct && r.points<=500*r.correct &&
    Number.isSafeInteger(r.date) && r.date>=1577836800000 && r.date<=Date.now()+300000;
}
export default async function scores(req){
  if(req.method!=="GET" && req.method!=="POST")return json({error:"Methode niet toegestaan."},405);
  let r;
  if(req.method==="POST"){
    try{
      const body=await req.text();
      if(body.length>2048)return json({error:"Score te groot."},413);
      r=JSON.parse(body);
    }catch{return json({error:"Ongeldige score."},400)}
    if(!valid(r))return json({error:"Ongeldige score of bijnaam."},400);
  }
  try{
    const db=getDatabase();
    if(req.method==="POST"){
      await db.sql`INSERT INTO topo_scores (id,name,points,correct,total,mode,category,played_at_ms)
        VALUES (${r.id},${r.name},${r.points},${r.correct},${r.total},${r.mode},${r.category},${r.date})
        ON CONFLICT (id) DO NOTHING`;
      return json({saved:true},201);
    }
    const rows=await db.sql`SELECT id,name,points,correct,total,mode,category,played_at_ms
      FROM (SELECT *, row_number() OVER (PARTITION BY mode,category ORDER BY points DESC,correct DESC,played_at_ms ASC,id ASC) AS rn FROM topo_scores) ranked
      WHERE rn<=20 ORDER BY mode,category,rn`;
    return json({scores:rows.map(r=>({id:r.id,name:r.name,points:Number(r.points),correct:Number(r.correct),total:Number(r.total),mode:r.mode,category:r.category,date:Number(r.played_at_ms)}))});
  }catch(e){console.error("Topo score database:",e?.message||"onbekend");return json({error:"Scorebord tijdelijk niet bereikbaar."},503)}
}
