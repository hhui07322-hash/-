const dimensions = [
  {key:"social",name:"社交能量",low:"独处充电",high:"互动充电",desc:"你从独处与互动中获取能量的倾向。"},
  {key:"planning",name:"行动节奏",low:"随性探索",high:"计划推进",desc:"你面对任务时偏向灵活应变还是提前安排。"},
  {key:"emotion",name:"情绪表达",low:"内敛消化",high:"直接表达",desc:"你处理感受时更常选择内部整理还是表达出来。"},
  {key:"curiosity",name:"探索好奇",low:"熟悉深耕",high:"新鲜探索",desc:"你对稳定熟悉与未知体验的偏好。"},
  {key:"empathy",name:"共情关注",low:"事实导向",high:"感受导向",desc:"你做判断时对事实逻辑与他人感受的关注方式。"},
  {key:"resilience",name:"压力应对",low:"慢热恢复",high:"快速调整",desc:"遇到变化或压力时，你恢复节奏的自我感受。"}
];

const questions = [
 ["朋友临时约你参加一个有很多陌生人的聚会，你会？",["先问清都有谁，再决定去不去。","到了现场再说，认识新朋友也挺有意思。","先答应，临出门又想在家待着。","带一个熟悉的人一起，比较自在。"],0,[[0,0,0,0,0,0],[3,0,1,3,1,1],[-2,1,0,-1,0,-1],[1,0,0,1,2,1]]],
 ["周末突然空出一整天，你最可能？",["列个小清单，把拖着的事处理掉。","睡到自然醒，想到什么做什么。","约人吃饭或出去走走。","留给一个最近很想尝试的新爱好。"],1,[[0,3,0,0,0,2],[0,-3,0,1,0,0],[3,-1,2,1,2,1],[1,0,0,3,0,1]]],
 ["收到一条让你有点不舒服的消息，你通常？",["先放一放，想清楚再回复。","直接问对方是什么意思。","找信任的人聊聊。","先判断事情本身，再决定要不要在意。"],2,[[0,0,-2,0,0,0],[1,0,3,0,0,2],[2,0,2,0,3,1],[0,1,-1,0,-2,2]]],
 ["旅行到一个陌生城市，你更愿意？",["按攻略走，重要地点都不漏。","沿着有趣的小路随便逛。","先找当地人推荐，再临时调整。","只安排一两个目标，其他留白。"],3,[[0,3,0,-2,0,1],[1,-3,0,3,0,2],[2,-1,1,3,2,2],[0,-1,0,1,0,1]]],
 ["团队讨论出现分歧，你会先做什么？",["把不同意见整理成可执行的方案。","观察大家的情绪，避免气氛僵掉。","说出自己的看法，尽快把问题摊开。","先听完所有人的理由。"],4,[[0,3,0,0,0,2],[1,0,1,0,3,1],[1,0,3,0,-1,2],[0,-1,-1,1,2,1]]],
 ["计划好的事情突然被取消，你的第一反应？",["有点失落，但马上安排替代方案。","正好，获得了意外的自由时间。","会想是不是哪里出了问题。","先休息一下，等心情恢复。"],5,[[0,2,0,0,0,3],[0,-3,1,2,0,3],[-1,0,-2,0,1,-2],[0,-1,-2,0,1,-2]]],
 ["你刚到一个新团队，最自然的状态是？",["先熟悉规则和每个人的分工。","主动打招呼，尽快融入。","找一个聊得来的人慢慢建立联系。","先观察一阵，确认氛围再行动。"],0,[[0,2,0,-1,0,1],[3,0,2,1,2,2],[1,0,1,0,3,1],[-3,0,-1,0,1,1]]],
 ["面对一项期限较远的任务，你通常？",["拆成小步骤，提前完成。","先做感兴趣的部分，慢慢推进。","临近截止时效率最高。","先收集资料，找到方向再开始。"],1,[[0,3,0,0,0,2],[0,-2,0,2,0,1],[0,-3,0,0,0,-1],[0,1,0,2,0,1]]],
 ["看到朋友明显不开心，你会？",["问问发生了什么，陪他理一理。","不急着问，先陪在身边。","讲点轻松的事，试着逗他笑。","给一些具体建议，帮他解决问题。"],2,[[1,0,2,0,3,1],[1,0,0,0,3,2],[3,0,3,1,2,2],[0,2,0,0,-1,3]]],
 ["如果可以免费学一门新东西，你选？",["能立刻用在生活或工作里的技能。","完全陌生、听起来很有趣的领域。","能深入研究很久的专业内容。","可以和别人一起完成的创作。"],3,[[0,1,0,0,0,1],[0,-1,0,3,0,2],[0,2,0,1,0,1],[3,0,2,3,2,1]]],
 ["别人向你倾诉烦恼时，你更常？",["先确认事实和问题在哪里。","认真听感受，让对方知道被理解。","边听边帮忙想解决办法。","看对方需要什么，不急着给建议。"],4,[[0,1,0,0,-3,1],[0,0,2,0,3,1],[0,2,0,0,0,2],[0,-1,0,0,3,1]]],
 ["遇到连续几天不顺利，你会？",["给自己定一个小目标，重新找回掌控感。","找朋友说说，换换心情。","暂时降低要求，慢慢恢复。","换个环境或做点新事打破状态。"],5,[[0,3,0,0,0,3],[3,0,3,1,3,2],[-1,-2,-2,0,1,-1],[1,-1,1,3,0,3]]],
 ["聚餐时大家都在聊天，你更像？",["认真听，偶尔补充一个观察。","话题来了就接，常常越聊越起劲。","和身边一两个人聊得很深入。","负责抛出新话题，让大家参与。"],0,[[-3,0,0,0,1,0],[3,0,2,1,2,1],[0,0,1,0,3,0],[3,-1,2,2,2,2]]],
 ["整理房间时，你倾向于？",["先规划区域，再按顺序整理。","看到哪里乱就先处理哪里。","边整理边回忆物品背后的故事。","只整理最影响生活的部分。"],1,[[0,3,0,0,0,1],[0,-2,0,0,0,2],[0,-1,2,1,3,0],[0,-1,0,0,0,2]]],
 ["被误解时，你最希望对方？",["听我把事情完整解释一遍。","能察觉我的感受和委屈。","直接指出误会在哪里，一起解决。","给彼此一点时间，之后再谈。"],2,[[0,1,3,0,-1,2],[0,0,2,0,3,1],[0,2,2,0,-1,3],[-1,0,-2,0,1,0]]],
 ["你更容易被哪种体验吸引？",["熟悉街区里一家新开的店。","地图上从没听说过的小镇。","一项可以反复打磨的长期爱好。","临时起意、没有计划的小冒险。"],3,[[1,0,0,2,1,1],[0,-1,0,3,0,2],[0,2,0,-1,0,1],[2,-3,2,3,1,2]]],
 ["做选择时，你最在意？",["有没有足够的信息支撑。","会不会影响重要的人。","是不是符合自己的原则。","能不能让事情继续向前。"],4,[[0,2,0,0,-2,1],[0,0,1,0,3,1],[0,1,0,0,1,2],[0,3,0,1,-1,3]]],
 ["突发状况打乱一天安排，你会？",["快速重排优先级。","先处理眼前最紧急的事。","需要一点时间适应变化。","把它当成新的机会。"],5,[[0,3,0,0,0,3],[0,1,0,0,0,2],[-1,0,-1,0,1,-2],[1,-2,1,3,1,3]]],
 ["在安静的咖啡馆，你通常？",["戴耳机做自己的事。","观察周围的人和细节。","和同行的人聊很久。","读点东西，想到什么记下来。"],0,[[-3,0,0,0,0,1],[-1,0,0,2,2,1],[3,0,2,0,3,1],[-2,0,0,2,1,1]]],
 ["收到一个开放式创作任务，你会？",["先找参考案例，搭出框架。","先做一个粗糙版本，再不断调整。","和别人讨论，碰撞想法。","从一个很特别的点子开始。"],1,[[0,3,0,0,0,2],[0,-2,0,2,0,2],[3,0,1,3,2,1],[0,-1,1,3,0,1]]],
 ["看到陌生人遇到小麻烦，你会？",["观察一下，确认是否需要帮助。","主动上前问问能不能帮忙。","找工作人员或更合适的人处理。","如果不耽误太久，会直接帮一把。"],2,[[-2,0,0,0,1,1],[2,0,2,0,3,2],[0,1,0,0,0,2],[1,-1,1,0,2,2]]],
 ["你最喜欢哪种成长方式？",["持续练习，把一件事做扎实。","不断尝试，找到真正喜欢的方向。","和优秀的人交流，获得启发。","完成一个有挑战的目标。"],3,[[0,3,0,-1,0,2],[1,-2,0,3,0,2],[3,0,1,2,3,1],[0,3,0,2,0,3]]],
 ["朋友临时改变约定，你会？",["希望提前沟通，方便调整。","没关系，看看新安排是什么。","有点介意，但会理解原因。","如果影响很大，会直接说明。"],4,[[0,3,0,0,0,2],[2,-3,1,2,1,2],[0,0,-2,0,3,-1],[1,1,3,0,-1,2]]],
 ["完成一件困难的事后，你通常？",["复盘过程，记下可改进的地方。","先好好庆祝，享受完成的感觉。","想找人分享这份开心。","马上开始琢磨下一件事。"],5,[[0,3,0,0,0,2],[1,-1,3,1,1,3],[3,0,3,0,3,2],[0,3,0,3,0,3]]],
 ["如果给现在的自己留一句话，你更想写？",["慢一点也没关系，方向要清楚。","去试试，答案会在路上出现。","照顾好感受，也允许自己表达。","相信自己有能力调整和重新开始。"],5,[[0,3,0,0,1,1],[1,-2,0,3,0,3],[0,0,3,0,3,1],[0,1,1,1,0,3]]]
];

const archetypes = [
 {name:"温柔的观察者",tag:"细节捕手 · 安静共情",summary:"你习惯先看清周围，再决定把注意力放在哪里。你可能不急着成为人群中心，却常常记得别人忽略的小细节。熟悉的节奏能让你安心，真正打动你的往往是有内容的交流。",strength:"观察细致，能留意到情境与他人的细微变化。",watch:"容易把想法留在心里，重要需求不妨说得更明确。"},
 {name:"灵感漫游家",tag:"好奇心 · 即兴行动",summary:"新鲜事物很容易点亮你的注意力。你喜欢从不同角度看问题，也愿意给计划留出变化空间。你常能带来意料之外的点子，让日常多一点新鲜感。",strength:"适应变化快，善于发现新路径与新可能。",watch:"灵感很多时，挑一两件真正重要的事持续推进。"},
 {name:"可靠的行动派",tag:"目标感 · 稳定推进",summary:"你倾向于把复杂事情拆开处理，用行动建立确定感。别人可能觉得你靠谱、有执行力。你在意事情是否真正落地，也愿意为重要目标投入耐心。",strength:"组织能力和持续推进能力较强。",watch:"给自己留出弹性，休息不是任务失败。"},
 {name:"热情的连接者",tag:"互动能量 · 温暖表达",summary:"人与人的连接常常能给你带来动力。你愿意分享、回应，也乐于让身边的人参与其中。你的热情能让关系更快升温，不过也值得给自己保留独处空间。",strength:"表达主动，容易营造开放、有参与感的氛围。",watch:"不必承担每个人的情绪，照顾自己的边界同样重要。"},
 {name:"清醒的共情者",tag:"理性判断 · 感受敏锐",summary:"你会同时留意事情本身和人的感受，努力在理解与判断之间找到平衡。遇到问题时，你希望弄清缘由，也不愿轻易忽视关系里的细节。",strength:"能兼顾事实与感受，适合处理复杂沟通。",watch:"遇到两难时，先分清哪些责任属于自己。"},
 {name:"自由的探索者",tag:"独立选择 · 灵活调整",summary:"你重视自主空间，也愿意根据现实情况调整路线。对你来说，生活需要一些可选择的余地。你不一定追求热闹，却希望做的事有自己的意义。",strength:"自主性强，面对变化有重新选择的能力。",watch:"把长期目标拆成小步骤，减少被临时兴趣带跑。"}
];

let current=0, answers=[], lastResult=null;
const $=id=>document.getElementById(id);
function showView(id){document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));$(id).classList.add("active");window.scrollTo({top:0,behavior:"smooth"});}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300);}
function start(){current=0;answers=Array(questions.length).fill(null);renderQuestion();showView("quizView");}
function renderQuestion(){
 const q=questions[current],pct=Math.round((current+1)/questions.length*100);
 $("questionText").textContent=q[0];$("questionCategory").textContent=dimensions[q[2]].name;
 $("progressText").textContent=`第 ${current+1} / ${questions.length} 题`;$("progressPct").textContent=pct+"%";$("progressBar").style.width=pct+"%";
 $("options").innerHTML="";
 q[1].forEach((label,i)=>{const b=document.createElement("button");b.className="option"+(answers[current]===i?" selected":"");b.innerHTML=`<span class="option-letter">${String.fromCharCode( A_CODE+i)}</span><span></span>`;b.lastChild.textContent=label;b.onclick=()=>{answers[current]=i;renderQuestion();};$("options").appendChild(b);});
 $("nextBtn").disabled=answers[current]===null;$("nextBtn").textContent=current===questions.length-1?"查看我的结果 →":"下一题 →";
}
const A_CODE=65;
function next(){if(answers[current]===null)return;if(current<questions.length-1){current++;renderQuestion();}else finish();}
function calculate(){
 const raw=dimensions.map(()=>0),counts=dimensions.map(()=>0);
 questions.forEach((q,i)=>{const d=q[2],v=q[3][answers[i]][d];raw[d]+=v;counts[d]++;});
 const scores=raw.map((v,i)=>Math.max(0,Math.min(100,Math.round(50+v*3.7))));
 const sorted=[...scores].map((v,i)=>({v,i})).sort((a,b)=>b.v-a.v);
 let archetypeIndex;
 const social=scores[0],plan=scores[1],express=scores[2],curious=scores[3],empathy=scores[4],res=scores[5];
 if(social>=58&&empathy>=58)archetypeIndex=3;
 else if(curious>=60&&plan<55)archetypeIndex=1;
 else if(plan>=62&&res>=55)archetypeIndex=2;
 else if(empathy>=60&&social<58)archetypeIndex=0;
 else if(empathy>=55&&scores[1]>=48)archetypeIndex=4;
 else archetypeIndex=5;
 return {scores,archetype:archetypes[archetypeIndex],top:sorted.slice(0,3).map(x=>dimensions[x.i].name),date:new Date().toISOString()};
}
function finish(){lastResult=calculate();const r=lastResult;const report={...r,id:Date.now()};localStorage.setItem("personality_last",JSON.stringify(report));const history=JSON.parse(localStorage.getItem("personality_history")||"[]");history.unshift(report);localStorage.setItem("personality_history",JSON.stringify(history.slice(0,30)));renderResult(r);showView("resultView");}
function renderResult(r){
 $("resultName").textContent=r.archetype.name;$("resultSummary").textContent=r.archetype.summary;
 $("resultTags").innerHTML=`<span class="tag">${r.archetype.tag}</span>`+r.top.map(x=>`<span class="tag">${x}</span>`).join("");
 $("strengths").innerHTML=`<div class="insight"><b>✦ 你的优势</b><p>${r.archetype.strength}</p></div><div class="insight"><b>⌁ 温柔提醒</b><p>${r.archetype.watch}</p></div>`+r.top.map(n=>{const d=dimensions.find(x=>x.name===n);return `<div class="insight"><b>${n}</b><p>${d.desc}</p></div>`}).join("");
 $("dimensionLegend").innerHTML=dimensions.map((d,i)=>`<div class="dimension-item"><span>${d.name}</span><strong>${r.scores[i]}</strong></div>`).join("");
 drawRadar(r.scores);$("aiReport").textContent=buildLocalAI(r);$("aiStatus").textContent="当前显示内置分析，可配置 AI 服务生成扩展解读。";
}
function buildLocalAI(r){const high=r.scores.map((v,i)=>({v,i})).sort((a,b)=>b.v-a.v);const low=[...high].reverse();return `从这次回答来看，你的突出倾向是「${dimensions[high[0].i].name}」与「${dimensions[high[1].i].name}」。${dimensions[high[0].i].desc}\n\n你可以把这项优势用在需要${high[0].i===1?"组织和推进":high[0].i===3?"探索和学习":high[0].i===4?"沟通与协作":"观察与判断"}的场景里。与此同时，得分相对较低的「${dimensions[low[0].i].name}」并不代表能力不足，只说明这类方式可能不是你最自然的起点。\n\n一个小练习：下次遇到重要选择，先写下你真正重视的两件事，再决定下一步。你不需要把自己变成另一种人，只需要多几种可用的选择。`;}
function drawRadar(scores){
 const c=$("radarChart"),ctx=c.getContext("2d"),w=c.width,h=c.height,cx=w/2,cy=h/2+8,R=190,n=6;ctx.clearRect(0,0,w,h);
 const angle=i=>-Math.PI/2+i*2*Math.PI/n;
 for(let level=20;level<=100;level+=20){ctx.beginPath();for(let i=0;i<n;i++){const x=cx+Math.cos(angle(i))*R*level/100,y=cy+Math.sin(angle(i))*R*level/100;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.closePath();ctx.strokeStyle="#e9e6f3";ctx.lineWidth=2;ctx.stroke();}
 for(let i=0;i<n;i++){ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(angle(i))*R,cy+Math.sin(angle(i))*R);ctx.strokeStyle="#eeeaf6";ctx.stroke();}
 ctx.beginPath();scores.forEach((v,i)=>{const x=cx+Math.cos(angle(i))*R*v/100,y=cy+Math.sin(angle(i))*R*v/100;i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.closePath();ctx.fillStyle="rgba(118,103,216,.20)";ctx.fill();ctx.strokeStyle="#7667d8";ctx.lineWidth=4;ctx.stroke();
 scores.forEach((v,i)=>{const x=cx+Math.cos(angle(i))*R*v/100,y=cy+Math.sin(angle(i))*R*v/100;ctx.beginPath();ctx.arc(x,y,6,0,Math.PI*2);ctx.fillStyle="#7667d8";ctx.fill();});
 ctx.fillStyle="#77758c";ctx.font="600 17px Noto Sans SC";ctx.textAlign="center";ctx.textBaseline="middle";dimensions.forEach((d,i)=>{const x=cx+Math.cos(angle(i))*(R+42),y=cy+Math.sin(angle(i))*(R+42);ctx.fillText(d.name,x,y);});
}
async function generateAI(){
 const btn=$("aiBtn");btn.disabled=true;$("aiStatus").textContent="正在生成…";
 try{const response=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({archetype:lastResult.archetype.name,scores:lastResult.scores,dimensions:dimensions.map(d=>({name:d.name,description:d.desc})),top:lastResult.top})});
 if(!response.ok)throw new Error("服务端未配置或请求失败");const data=await response.json();$("aiReport").textContent=data.analysis||"AI 未返回分析内容";$("aiStatus").textContent="AI 解读已生成。";
 }catch(e){$("aiStatus").textContent="AI 服务暂不可用，已保留内置分析。";toast("AI 未连接。请按 README 配置服务端。");}
 finally{btn.disabled=false;}
}
function historyItems(){const list=JSON.parse(localStorage.getItem("personality_history")||"[]");$("historyList").innerHTML=list.length?list.map((r,i)=>`<article class="history-card"><div><h3>${escapeHtml(r.archetype.name)}</h3><p>${new Date(r.date).toLocaleString("zh-CN")} · ${r.top.join(" / ")}</p></div><span class="history-score">第 ${list.length-i} 次</span></article>`).join(""):'<div class="empty-state">还没有测试记录。完成第一次测试后，结果会保存在这里。</div>';}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function share(){const r=lastResult;const text=`我在「拾光人格实验室」测出的趣味人格是：${r.archetype.name}\n${r.archetype.tag}\n我的前三个倾向：${r.top.join("、")}\n来试试：${location.href}`;try{if(navigator.share)await navigator.share({title:"我的趣味人格结果",text});else{await navigator.clipboard.writeText(text);toast("结果文字已复制，可以发给朋友啦。");}}catch(e){if(e.name!=="AbortError")toast("分享暂不可用。");}}
function downloadReport(){const c=document.createElement("canvas");c.width=1000;c.height=1250;const x=c.getContext("2d");x.fillStyle="#fbfaff";x.fillRect(0,0,c.width,c.height);x.fillStyle="#7667d8";x.font="bold 28px sans-serif";x.fillText("拾光人格实验室",70,90);x.fillStyle="#25233a";x.font="bold 54px sans-serif";x.fillText(lastResult.archetype.name,70,190);x.fillStyle="#77758c";x.font="24px sans-serif";x.fillText(lastResult.archetype.tag,70,240);x.font="22px sans-serif";wrapText(x,lastResult.archetype.summary,70,310,850,40);const chart=$("radarChart");x.drawImage(chart,190,490,620,540);x.fillStyle="#77758c";x.font="20px sans-serif";dimensions.forEach((d,i)=>x.fillText(`${d.name}  ${lastResult.scores[i]}`,70+(i%2)*440,1090+Math.floor(i/2)*42));x.fillStyle="#aaa";x.font="16px sans-serif";x.fillText("仅供娱乐与自我探索，不构成心理诊断。",70,1220);const a=document.createElement("a");a.download="我的趣味人格报告.png";a.href=c.toDataURL("image/png");a.click();}
function wrapText(ctx,text,x,y,maxWidth,lineHeight){let line="",yy=y;for(const ch of text){if(ctx.measureText(line+ch).width>maxWidth){ctx.fillText(line,x,yy);line=ch;yy+=lineHeight;}else line+=ch;}ctx.fillText(line,x,yy);}
$("startBtn").onclick=start;$("nextBtn").onclick=next;$("quitBtn").onclick=()=>showView("homeView");$("historyNav").onclick=()=>{historyItems();showView("historyView");};$("homeNav").onclick=()=>showView("homeView");$("againBtn").onclick=start;$("shareBtn").onclick=share;$("downloadBtn").onclick=downloadReport;$("aiBtn").onclick=generateAI;$("clearHistoryBtn").onclick=()=>{if(confirm("确定清空这台设备上的所有测试记录吗？")){localStorage.removeItem("personality_history");historyItems();toast("本机记录已清空。");}};
