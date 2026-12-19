// Cloudflare Worker (free). Keeps your API key secret. Secrets to set: AIML_KEY. Optional vars: MODEL, ALLOWED_ORIGIN
export default{async fetch(req,env){
const origin=env.ALLOWED_ORIGIN||"*";
const cors={"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Methods":"POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
if(req.method==="OPTIONS")return new Response(null,{headers:cors});
if(req.method!=="POST")return new Response("ok",{headers:cors});
try{
const {question,context}=await req.json();
const ctx=(context||[]).map(c=>`• ${c.title}\n${c.text}\nఅర్థం: ${c.meaning}\nమూలం: ${c.source}`).join("\n\n");
const system="You are a gentle Telugu devotional helper for an elderly user. Answer ONLY in simple Telugu, in at most 6 short sentences. Use ONLY the library context given. If the context is empty or does not contain the answer, say in Telugu that this is not in the library yet. Never invent or change any verse, mantra or source.";
const r=await fetch("https://api.aimlapi.com/v1/chat/completions",{method:"POST",
headers:{"Content-Type":"application/json","Authorization":"Bearer "+env.AIML_KEY},
body:JSON.stringify({model:env.MODEL||"gpt-4o-mini",max_tokens:500,temperature:.2,
messages:[{role:"system",content:system},{role:"user",content:`ప్రశ్న: ${question}\n\nLibrary context:\n${ctx||"(empty)"}`}]})});
const j=await r.json();
return new Response(JSON.stringify({answer:j.choices?.[0]?.message?.content||""}),{headers:{...cors,"Content-Type":"application/json"}});
}catch(e){return new Response(JSON.stringify({answer:""}),{status:500,headers:{...cors,"Content-Type":"application/json"}})}
}}
