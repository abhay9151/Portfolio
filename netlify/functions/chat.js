// Keeps your Gemini key secret on the server. Set GEMINI_API_KEY in Netlify > Site settings > Environment variables.
exports.handler=async(event)=>{
  if(event.httpMethod!=="POST")return{statusCode:405,body:"POST only"};
  const key=process.env.GEMINI_API_KEY;
  if(!key)return{statusCode:500,body:JSON.stringify({error:"GEMINI_API_KEY is not set"})};
  try{
    const{systemInstruction,contents}=JSON.parse(event.body);
    const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`,{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({systemInstruction,contents:(contents||[]).slice(-12),generationConfig:{maxOutputTokens:600,temperature:.5}})});
    return{statusCode:r.status,headers:{"Content-Type":"application/json"},body:await r.text()};
  }catch(e){return{statusCode:500,body:JSON.stringify({error:String(e)})}}
};
