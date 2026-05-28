/* =========================================================================
   mirAI NEXT｜ストラクチャー  Frontend Behaviors
   ========================================================================= */

/* ---------- Feather Icons ---------- */
document.addEventListener('DOMContentLoaded',()=>{
  if(window.feather) feather.replace({width:16,height:16,'stroke-width':2});
});

/* ---------- KPI count-up ---------- */
function animateCount(el){
  const target=parseFloat(el.dataset.count);
  const decimals=parseInt(el.dataset.decimal||0);
  const dur=1400;const start=performance.now();
  const unitHTML=el.querySelector('.unit')?el.querySelector('.unit').outerHTML:'';
  function step(now){
    const t=Math.min(1,(now-start)/dur);
    const eased=1-Math.pow(1-t,3);
    const val=target*eased;
    el.innerHTML=val.toLocaleString('ja-JP',{minimumFractionDigits:decimals,maximumFractionDigits:decimals})+unitHTML;
    if(t<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
window.addEventListener('load',()=>{
  document.querySelectorAll('.kpi-val[data-count]').forEach(animateCount);
});

/* ---------- Live counter (hero) ---------- */
setInterval(()=>{
  const el=document.getElementById('liveCount');if(!el)return;
  const cur=parseInt(el.textContent.replace(/,/g,''));
  const next=cur+Math.floor(Math.random()*4)+1;
  el.textContent=next.toLocaleString('ja-JP');
},2800);

/* ---------- Sync time ticker ---------- */
let syncSec=0;
setInterval(()=>{
  syncSec=Math.min(syncSec+5,180);
  const el=document.getElementById('syncTime');
  if(!el)return;
  el.textContent= syncSec<60?`${syncSec}秒前`:`${Math.floor(syncSec/60)}分前`;
  if(syncSec>=180) syncSec=0;
},5000);

/* ---------- Chart.js global defaults ---------- */
if(window.Chart){
  Chart.defaults.font.family='"Hiragino Kaku Gothic ProN","Yu Gothic UI","Segoe UI",sans-serif';
  Chart.defaults.font.size=11.5;
  Chart.defaults.color='#4a5878';
  Chart.defaults.plugins.legend.labels.usePointStyle=true;
  Chart.defaults.plugins.legend.labels.boxWidth=8;
  Chart.defaults.plugins.legend.labels.padding=14;
}

/* ---------- Sparklines for KPI ---------- */
function buildSparkline(canvasId,color){
  const ctx=document.getElementById(canvasId);if(!ctx)return;
  const data=Array.from({length:12},()=>40+Math.random()*60);
  // create gradient
  const gradient=ctx.getContext('2d').createLinearGradient(0,0,0,40);
  gradient.addColorStop(0,color+'55');
  gradient.addColorStop(1,color+'00');
  new Chart(ctx,{type:'line',data:{labels:data.map((_,i)=>i),datasets:[{
    data,borderColor:color,backgroundColor:gradient,borderWidth:2,fill:true,
    tension:.4,pointRadius:0
  }]},options:{
    responsive:true,maintainAspectRatio:false,
    plugins:{legend:{display:false},tooltip:{enabled:false}},
    scales:{x:{display:false},y:{display:false}}
  }});
}
window.addEventListener('load',()=>{
  buildSparkline('spark1','#2563ff');
  buildSparkline('spark2','#10b981');
  buildSparkline('spark3','#ff6b6b');
  buildSparkline('spark4','#7c5cff');
});

/* ---------- Trend Chart ---------- */
window.addEventListener('load',()=>{
  const ctx=document.getElementById('trendChart');if(!ctx)return;
  const labels=['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12'];
  const g1=ctx.getContext('2d').createLinearGradient(0,0,0,300);
  g1.addColorStop(0,'rgba(37,99,255,.30)');g1.addColorStop(1,'rgba(37,99,255,0)');
  new Chart(ctx,{type:'line',data:{labels,datasets:[
    {label:'効果スコア',data:[72,74,73,76,78,80,79,82,83,85,86,87.2],borderColor:'#2563ff',backgroundColor:g1,borderWidth:2.5,fill:true,tension:.4,pointRadius:0,pointHoverRadius:6},
    {label:'関心度',data:[78,80,82,84,85,86,88,89,90,91,92,92.5],borderColor:'#ff6b6b',borderWidth:2.5,fill:false,tension:.4,pointRadius:0,pointHoverRadius:6,borderDash:[]},
    {label:'育成貢献度',data:[60,62,64,65,67,69,70,72,73,74,75,76.4],borderColor:'#7c5cff',borderWidth:2.5,fill:false,tension:.4,pointRadius:0,pointHoverRadius:6,borderDash:[6,3]}
  ]},options:{
    responsive:true,maintainAspectRatio:false,
    interaction:{intersect:false,mode:'index'},
    plugins:{
      legend:{align:'end'},
      tooltip:{backgroundColor:'rgba(15,27,53,.95)',padding:10,cornerRadius:8,callbacks:{label:c=>` ${c.dataset.label}: ${c.parsed.y}`}}
    },
    scales:{
      x:{grid:{display:false},border:{display:false}},
      y:{grid:{color:'#eef2fa',drawBorder:false},border:{display:false},min:50,max:100,ticks:{stepSize:10,callback:v=>v}}
    }
  }});
});

/* ---------- Industry Doughnut ---------- */
window.addEventListener('load',()=>{
  const ctx=document.getElementById('industryChart');if(!ctx)return;
  new Chart(ctx,{type:'doughnut',data:{
    labels:['製造','医療','農業','金融','航空宇宙','ゲーム/エンタメ','物流','建築','エネルギー','IT/AI'],
    datasets:[{
      data:[18,16,12,11,10,9,7,7,5,5],
      backgroundColor:['#2563ff','#7c5cff','#10b981','#f59e0b','#ff6b6b','#0bc5b6','#a855f7','#6366f1','#84cc16','#ec4899'],
      borderColor:'#fff',borderWidth:2,hoverOffset:8
    }]
  },options:{
    responsive:true,maintainAspectRatio:false,
    cutout:'62%',
    plugins:{
      legend:{position:'right',labels:{padding:8,font:{size:11}}},
      tooltip:{backgroundColor:'rgba(15,27,53,.95)',padding:10,cornerRadius:8,callbacks:{label:c=>` ${c.label}: ${c.parsed}%`}}
    }
  }});
});

/* ---------- Career Bar Chart ---------- */
window.addEventListener('load',()=>{
  const ctx=document.getElementById('careerChart');if(!ctx)return;
  new Chart(ctx,{type:'bar',data:{
    labels:['ITエンジニア','医療従事者','研究者','教員','クリエイター','起業家','公務員','製造技術者','金融','建築/設計'],
    datasets:[{
      label:'適性スコア(平均)',
      data:[92,88,85,82,80,78,76,74,72,70],
      backgroundColor:(c)=>{
        const v=c.parsed?.y??c.raw;
        const ctx2=c.chart.ctx;const g=ctx2.createLinearGradient(0,0,0,260);
        g.addColorStop(0,'#2563ff');g.addColorStop(1,'#7c5cff');return g;
      },
      borderRadius:6,borderSkipped:false,maxBarThickness:24
    }]
  },options:{
    responsive:true,maintainAspectRatio:false,
    plugins:{legend:{display:false},tooltip:{backgroundColor:'rgba(15,27,53,.95)',cornerRadius:8}},
    scales:{
      x:{grid:{display:false},ticks:{maxRotation:0,minRotation:0,font:{size:10}}},
      y:{grid:{color:'#eef2fa'},border:{display:false},min:50,max:100}
    }
  }});
});

/* ---------- Scatter Chart (効果 × 関心度) ---------- */
window.addEventListener('load',()=>{
  const ctx=document.getElementById('scatterChart');if(!ctx)return;
  const pts=Array.from({length:36},()=>{
    return {x:60+Math.random()*38,y:55+Math.random()*42,r:5+Math.random()*8};
  });
  new Chart(ctx,{type:'bubble',data:{datasets:[{
    label:'カリキュラム',data:pts,
    backgroundColor:(c)=>{
      const v=c.raw.y;
      if(v>85)return 'rgba(124,92,255,.55)';
      if(v>75)return 'rgba(37,99,255,.55)';
      if(v>65)return 'rgba(11,197,182,.55)';
      return 'rgba(255,107,107,.45)';
    },
    borderColor:'rgba(255,255,255,.9)',borderWidth:1.5
  }]},options:{
    responsive:true,maintainAspectRatio:false,
    plugins:{
      legend:{display:false},
      tooltip:{backgroundColor:'rgba(15,27,53,.95)',cornerRadius:8,callbacks:{
        label:c=>` 効果:${c.parsed.x.toFixed(1)} / 関心:${c.parsed.y.toFixed(1)}`
      }}
    },
    scales:{
      x:{title:{display:true,text:'カリキュラム効果スコア →',color:'#7d8aa6',font:{size:11}},grid:{color:'#eef2fa'},border:{display:false},min:55,max:100},
      y:{title:{display:true,text:'関心度 →',color:'#7d8aa6',font:{size:11}},grid:{color:'#eef2fa'},border:{display:false},min:50,max:100}
    }
  }});
});

/* ---------- Heatmap (業種 × 教科) ---------- */
window.addEventListener('load',()=>{
  const grid=document.getElementById('heatmapGrid');if(!grid)return;
  const industries=['製造','医療','農業','金融','航空宇宙','ゲーム','物流','建築','エネルギー','IT/AI'];
  const subjects=['情報','数学','理科','社会','英語','国語','美術','体育'];

  // header
  const head=document.createElement('div');head.className='heatmap-head';
  head.appendChild(Object.assign(document.createElement('div'),{textContent:'業種＼教科'}));
  subjects.forEach(s=>head.appendChild(Object.assign(document.createElement('div'),{textContent:s})));
  grid.appendChild(head);

  // rows
  industries.forEach((ind,i)=>{
    const row=document.createElement('div');row.className='heatmap-row';
    const lbl=document.createElement('div');lbl.className='label';lbl.textContent=ind;row.appendChild(lbl);
    subjects.forEach((subj,j)=>{
      // Generate realistic correlation values
      let base=30+Math.random()*30;
      // Boost certain correlations
      if((ind==='製造'&&subj==='情報')||(ind==='医療'&&subj==='理科')||(ind==='金融'&&subj==='数学')||(ind==='ゲーム'&&subj==='美術')||(ind==='IT/AI'&&subj==='情報')||(ind==='航空宇宙'&&subj==='理科'))base+=30;
      const v=Math.min(99,Math.round(base+Math.random()*15));
      const cell=document.createElement('div');cell.className='heatmap-cell';
      cell.textContent=v;
      // color scale
      const t=v/100;
      const r=Math.round(238-(238-59)*t);
      const g=Math.round(243-(243-130)*t);
      const b=Math.round(252-(252-255)*t);
      const violet= v>85;
      cell.style.background= violet
        ? `linear-gradient(135deg,rgb(${r},${g},${b}),#7c5cff)`
        : `rgb(${r},${g},${b})`;
      cell.style.color = v>50?'#fff':'#0f1b35';
      cell.title=`${ind} × ${subj}：関心度 ${v}`;
      row.appendChild(cell);
    });
    grid.appendChild(row);
  });
});

/* ---------- VOC Feed ---------- */
const vocSeed=[
  {role:'student',name:'佐藤 みなみ さん',age:'高校2年',time:'たった今',text:'スマートファクトリーの授業、ロボットの仕組みが理解できて将来IT×製造の道に興味が出た！',meta:[['heart','42'],['message-circle','5']]},
  {role:'teacher',name:'田中 健 先生',age:'進路指導 / 高3',time:'2分前',text:'生徒のカリキュラム履歴から自動で適性レポートが作成される機能、進路面談が劇的に効率化しました。',meta:[['heart','28'],['message-circle','3']]},
  {role:'company',name:'A製薬株式会社 採用部',age:'企業担当',time:'5分前',text:'医療ICTカリキュラムの効果スコアが98％、これは産学連携の手応えを感じる数字です。来年度の協賛拡大を検討します。',meta:[['heart','51'],['message-circle','7']]},
  {role:'student',name:'山本 たかし さん',age:'中学3年',time:'8分前',text:'宇宙開発と物理の授業、ロケットを飛ばすシミュレーターが面白くて時間を忘れた。',meta:[['heart','37'],['message-circle','4']]},
  {role:'teacher',name:'伊藤 美咲 先生',age:'数学 / 高1',time:'11分前',text:'FinTechの授業を取り入れたら、数学の文章題への取組姿勢が変わった。実社会接続は本当に効く。',meta:[['heart','62'],['message-circle','9']]},
  {role:'company',name:'B食品メーカー 広報',age:'企業担当',time:'18分前',text:'アグリテック教材、生徒からの質問の質が想像以上に高くてうちの研究員も刺激を受けてます。',meta:[['heart','34'],['message-circle','6']]},
  {role:'student',name:'鈴木 さとし さん',age:'高校1年',time:'24分前',text:'mirAIに進路相談したら、自分でも気付かなかった「研究職」が向いてるって出てびっくり。',meta:[['heart','45'],['message-circle','8']]},
  {role:'teacher',name:'高橋 ゆう子 先生',age:'探究 / 中2',time:'31分前',text:'探究学習で複数業界をまたぐカリキュラムを組めるのが本当に便利。生徒の視野が広がります。',meta:[['heart','29'],['message-circle','2']]}
];
function vocAvatar(role){
  const map={student:'voc-student.webp',teacher:'voc-teacher.webp',company:'voc-company.webp'};
  return `assets/images/${map[role]||'voc-student.webp'}`;
}
function buildVOC(){
  const feed=document.getElementById('vocFeed');if(!feed)return;
  feed.innerHTML='';
  vocSeed.forEach(v=>{
    const el=document.createElement('div');el.className='voc-item';
    el.innerHTML=`
      <div class="voc-avatar" style="background-image:url('${vocAvatar(v.role)}')"></div>
      <div class="voc-body">
        <div class="voc-head">
          <span class="voc-name">${v.name}</span>
          <span class="voc-role ${v.role}">${v.role==='student'?'生徒 '+v.age:v.role==='teacher'?'教員 '+v.age:v.age}</span>
          <span class="voc-time">${v.time}</span>
        </div>
        <div class="voc-text">${v.text}</div>
        <div class="voc-meta">
          ${v.meta.map(([ic,n])=>`<span><i data-feather="${ic}" style="width:11px;height:11px"></i>${n}</span>`).join('')}
        </div>
      </div>`;
    feed.appendChild(el);
  });
  if(window.feather) feather.replace({width:16,height:16,'stroke-width':2});
}
window.addEventListener('load',buildVOC);

/* Auto-rotate new VOC */
const newVocPool=[
  {role:'student',name:'中村 ひかり さん',age:'高校2年',text:'mirAIの「あなたに似た先輩」機能で、進路の相談相手が見つかって心強い！',meta:[['heart','12'],['message-circle','2']]},
  {role:'teacher',name:'松本 大輔 先生',age:'情報 / 高2',text:'AIカリキュラムの自動更新、新指導要領に即対応していて助かります。',meta:[['heart','18'],['message-circle','3']]},
  {role:'company',name:'C建設 採用',age:'企業担当',text:'建築×探究の授業、生徒の発想がプロにも気付きを与えてくれます。',meta:[['heart','22'],['message-circle','4']]},
  {role:'student',name:'石井 こう さん',age:'中学3年',text:'ゲーム開発の授業、UIデザインが楽しすぎて家でも続けてます。',meta:[['heart','15'],['message-circle','1']]},
  {role:'teacher',name:'渡辺 さや 先生',age:'英語 / 高1',text:'生徒の関心領域に合わせて英語教材が変わるの、本当に素晴らしい。',meta:[['heart','19'],['message-circle','2']]}
];
let vocCursor=0;
setInterval(()=>{
  const feed=document.getElementById('vocFeed');if(!feed)return;
  const v=newVocPool[vocCursor%newVocPool.length];vocCursor++;
  const el=document.createElement('div');el.className='voc-item';
  el.innerHTML=`
    <div class="voc-avatar" style="background-image:url('${vocAvatar(v.role)}')"></div>
    <div class="voc-body">
      <div class="voc-head">
        <span class="voc-name">${v.name}</span>
        <span class="voc-role ${v.role}">${v.role==='student'?'生徒 '+v.age:v.role==='teacher'?'教員 '+v.age:v.age}</span>
        <span class="voc-time">たった今</span>
      </div>
      <div class="voc-text">${v.text}</div>
      <div class="voc-meta">${v.meta.map(([ic,n])=>`<span><i data-feather="${ic}" style="width:11px;height:11px"></i>${n}</span>`).join('')}</div>
    </div>`;
  feed.insertBefore(el,feed.firstChild);
  if(feed.children.length>14) feed.removeChild(feed.lastChild);
  if(window.feather) feather.replace({width:16,height:16,'stroke-width':2});
},9000);

/* ---------- Curriculum card click ---------- */
document.addEventListener('click',(e)=>{
  const card=e.target.closest('.curri-card');
  if(card){
    const t=card.querySelector('.curri-title')?.textContent||'カリキュラム';
    showToast(`「${t}」の詳細を mirAI Curriculum で開きます`);
  }
});

/* ---------- Chip toggle ---------- */
document.addEventListener('click',(e)=>{
  const chip=e.target.closest('.chip');
  if(!chip||!chip.parentElement.classList.contains('actions'))return;
  const sib=chip.parentElement.querySelectorAll('.chip');
  // only toggle range-style chips (not download/etc)
  if(chip.dataset.range || chip.textContent.match(/^(総合|中学|高校|探究|直近)/)){
    sib.forEach(s=>{ if(s.dataset.range||s.textContent.match(/^(総合|中学|高校|探究|直近)/)) s.classList.remove('active');});
    chip.classList.add('active');
  }
});

/* ---------- Sidebar nav active ---------- */
document.querySelectorAll('.sidebar .nav-item').forEach(item=>{
  item.addEventListener('click',()=>{
    document.querySelectorAll('.sidebar .nav-item').forEach(n=>n.classList.remove('active'));
    item.classList.add('active');
  });
});

/* ---------- Toast ---------- */
function showToast(msg){
  const t=document.getElementById('toast');
  const m=document.getElementById('toastMsg');
  if(!t||!m)return;
  m.textContent=msg;
  t.classList.add('show');
  clearTimeout(window.__toastTO);
  window.__toastTO=setTimeout(()=>t.classList.remove('show'),3000);
}
window.showToast=showToast;

/* Welcome toast */
window.addEventListener('load',()=>{
  setTimeout(()=>showToast('全APIが稼働中です。LOOP DATA を同期しました。'),1200);
});
