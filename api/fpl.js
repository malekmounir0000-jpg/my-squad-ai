const OK=[/^bootstrap-static\/$/,/^fixtures\/\?future=1$/,/^entry\/\d+\/$/,/^entry\/\d+\/event\/\d+\/picks\/$/];
module.exports=async(req,res)=>{
  const p=String(req.query.path||"");
  if(!OK.some(r=>r.test(p)))return res.status(400).json({error:"bad path"});
  try{
    const r=await fetch("https://fantasy.premierleague.com/api/"+p,{headers:{"User-Agent":"Mozilla/5.0"}});
    res.setHeader("Content-Type","application/json");
    res.setHeader("Cache-Control","s-maxage=300, stale-while-revalidate=600");
    res.status(r.status).send(await r.text());
  }catch(e){res.status(502).json({error:"upstream"})}
};
