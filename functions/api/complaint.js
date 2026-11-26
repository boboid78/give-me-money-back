// Optional Cloudflare Pages Function. Configure AI_API_KEY and AI_MODEL as secrets/variables.
// The browser-only letter generator works without this endpoint.
export async function onRequestPost({request, env}) {
  if (!env.AI_API_KEY || !env.AI_MODEL) return new Response(JSON.stringify({error:"AI is not configured"}),{status:503,headers:{"Content-Type":"application/json"}});
  let data; try { data=await request.json(); } catch { return new Response("Invalid JSON",{status:400}); }
  const allowed=["faulty","refund","service","cancel","billing","delivery","other"];
  if (!allowed.includes(data.category) || !data.business || !data.story || !data.outcome || !data.name) return new Response("Missing required details",{status:400});
  const prompt=`Draft a clear, firm but polite UK consumer complaint letter using only the facts supplied. Use UK English, no Oxford commas, no invented dates, order numbers, legal claims or facts. Mention legislation only where relevant and qualify it appropriately. Do not claim a guaranteed outcome. Ask for the requested remedy and a written response within 14 days. This is general consumer correspondence, not legal advice.\n\nDetails: ${JSON.stringify(data)}`;
  const response=await fetch(env.AI_API_URL || "https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Authorization":`Bearer ${env.AI_API_KEY}`,"Content-Type":"application/json"},body:JSON.stringify({model:env.AI_MODEL,messages:[{role:"user",content:prompt}],temperature:0.3})});
  if(!response.ok) return new Response(JSON.stringify({error:"AI service unavailable"}),{status:502,headers:{"Content-Type":"application/json"}});
  const result=await response.json(); const letter=result.choices?.[0]?.message?.content;
  if(!letter) return new Response(JSON.stringify({error:"No letter returned"}),{status:502,headers:{"Content-Type":"application/json"}});
  return new Response(JSON.stringify({letter}),{headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
}
