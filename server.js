// 可选 AI 服务端。API Key 只放在服务端环境变量，不要写进 app.js 或公开仓库。
const express = require("express");
const path = require("path");
const app = express();
app.use(express.json({limit:"30kb"}));
app.use(express.static(__dirname));

app.post("/api/analyze", async (req,res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return res.status(503).json({error:"Missing OPENAI_API_KEY"});
  const {archetype,scores,dimensions,top} = req.body || {};
  if (!Array.isArray(scores) || scores.length !== 6 || !Array.isArray(dimensions)) {
    return res.status(400).json({error:"Invalid assessment data"});
  }
  const prompt = `你是一位温和、谨慎的自我探索写作助手。请用简体中文，根据下面的趣味测验结果写一份约400-600字的个性化反思报告。说明优势、可能的盲点、在人际沟通/学习工作/压力场景中的建议，并给出三个可执行的小练习。不要诊断心理疾病，不要把分数当作科学诊断，不要使用绝对化标签，提醒用户这只是娱乐测验。\n人格类型：${archetype}\n维度得分（0-100）：${dimensions.map((d,i)=>`${d.name}：${scores[i]}（${d.description||""}）`).join("；")}\n突出维度：${(top||[]).join("、")}`;
  try {
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method:"POST",
      headers:{"Authorization":`Bearer ${apiKey}`,"Content-Type":"application/json"},
      body:JSON.stringify({model:process.env.OPENAI_MODEL || "gpt-4.1-mini",temperature:0.7,max_tokens:900,messages:[{role:"system",content:"你擅长用中文撰写清晰、友善、不做临床诊断的自我探索反馈。"},{"role":"user",content:prompt}]})
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(502).json({error:data.error?.message || "AI provider error"});
    res.json({analysis:data.choices?.[0]?.message?.content || "暂时没有生成内容。"});
  } catch (err) {
    console.error(err);
    res.status(500).json({error:"AI request failed"});
  }
});
const port = process.env.PORT || 3000;
app.listen(port,()=>console.log(`Personality test running at http://localhost:${port}`));
