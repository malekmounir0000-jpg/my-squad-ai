module.exports=async(req,res)=>{
  if(req.method!=="POST")return res.status(405).end();
  const key=process.env.ANTHROPIC_API_KEY;
  if(!key)return res.status(501).json({error:"no key"});
  const summary=String((req.body||{}).summary||"").slice(0,4000);
  try{
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",
      headers:{"x-api-key":key,"anthropic-version":"2023-06-01","content-type":"application/json"},
      body:JSON.stringify({model:"claude-sonnet-5-5",max_tokens:1000,messages:[{role:"user",
        content:"إنت خبير فانتازي الدوري الإنجليزي. بالعربي المصري البسيط، اشرح باختصار أهم 3 ترانسفيرات لازم المستخدم يعملها وليه، وحدد الكابتن، من البيانات دي (متخترعش أرقام):\n"+summary}]})});
    const d=await r.json();
    res.status(r.status).json({text:(d.content||[]).map(c=>c.text||"").join("")});
  }catch(e){res.status(502).json({error:"upstream"})}
};
