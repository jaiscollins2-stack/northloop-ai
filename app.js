// Theme
const root=document.documentElement,toggle=document.querySelector('[data-theme-toggle]');
const saved=localStorage.getItem('northloop-theme');if(saved)root.dataset.theme=saved;
function syncToggle(){if(toggle)toggle.textContent=root.dataset.theme==='dark'?'Light':'Dark';}
syncToggle();toggle?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('northloop-theme',root.dataset.theme);syncToggle();});

// Adaptive video: native HLS where available, hls.js elsewhere, MP4 fallback.
const video=document.querySelector('#northloop-video'),status=document.querySelector('#video-status');
if(video){
  const src='https://cdn.jsdelivr.net/gh/jaiscollins2-stack/northloop-ai@main/assets/hls/master.m3u8';
  const conn=navigator.connection||{};
  const startLevel=conn.saveData||/2g/.test(conn.effectiveType||'')?0:((conn.downlink||10)<2?0:(conn.downlink||10)<5?1:2);
  const labels=['360p','540p','720p'];
  if(video.canPlayType('application/vnd.apple.mpegurl')){video.src=src;if(status)status.textContent='Adaptive quality · adjusts to your connection as it plays.';}
  else if(window.Hls&&Hls.isSupported()){
    const hls=new Hls({startLevel,capLevelToPlayerSize:true});
    hls.loadSource(src);hls.attachMedia(video);
    if(status)status.textContent=`Auto quality · starting around ${labels[startLevel]} for your connection, adjusting as it plays.`;
    hls.on(Hls.Events.ERROR,(_,d)=>{if(d.fatal){hls.destroy();video.src='https://cdn.jsdelivr.net/gh/jaiscollins2-stack/northloop-ai@main/assets/northloop-30s-web.mp4';}});
  } else if(status)status.textContent='Lightweight version · loads only when you press play.';
}

// Interactive sample demo (fake data only)
const demoBtn=document.querySelector('#demo-next'),demoItems=[...document.querySelectorAll('#demo-list li')],demoMsg=document.querySelector('#demo-msg');
let demoStep=0;const demoTexts=['A client document arrives and is classified, renamed and filed automatically.','The month-end checklist updates itself — no spreadsheet chasing.','Missing items are listed clearly, ready for a polite reminder draft.','A human reviews and approves the reminder before anything is sent.','Complete: the file is tidy, tracked and closed.'];
demoBtn?.addEventListener('click',()=>{if(demoStep<demoItems.length){demoItems[demoStep].classList.add('done');demoItems[demoStep].querySelector('.dot').textContent='✓';}if(demoMsg)demoMsg.textContent=demoTexts[Math.min(demoStep,demoTexts.length-1)];demoStep++;if(demoStep>=demoItems.length){demoBtn.textContent='Restart sample demo';demoStep=0;demoItems.forEach((li,i)=>{li.classList.remove('done');li.querySelector('.dot').textContent=i+1;});}});

// ROI calculator (visitor's own numbers)
const hours=document.querySelector('#roi-hours'),rate=document.querySelector('#roi-rate'),roiOut=document.querySelector('#roi-out');
function roi(){if(!hours||!rate||!roiOut)return;const h=+hours.value,r=+rate.value,monthly=h*4.33;roiOut.textContent=`${monthly.toFixed(0)} hrs/mo · $${(monthly*r).toLocaleString('en-CA',{maximumFractionDigits:0})}/mo of staff time`;}
hours?.addEventListener('input',roi);rate?.addEventListener('input',roi);roi();

// Booking request -> prefilled email (no false instant-confirmation claim)
const form=document.querySelector('#booking-form');
form?.addEventListener('submit',e=>{
  e.preventDefault();
  const d=new FormData(form),date=d.get('date'),time=d.get('time');
  const day=new Date(date+'T12:00:00').getDay(),weekend=day===0||day===6;
  const [hh,mm]=time.split(':').map(Number),mins=hh*60+mm;
  const ok=weekend?(mins>=600&&mins<=1170):(mins>=1080&&mins<=1170);
  const msg=document.querySelector('#booking-msg');
  if(!ok){msg.textContent=weekend?'Please choose a weekend time between 10:00 AM and 9:30 PM Saskatchewan time.':'Please choose a weekday time between 6:00 PM and 9:30 PM Saskatchewan time.';return;}
  const subject=encodeURIComponent(`Free 30-minute consultation request — ${d.get('name')}`);
  const body=encodeURIComponent(`Hello Northloop,\n\nI would like to request a free 30-minute consultation.\n\nName: ${d.get('name')}\nBusiness: ${d.get('business')||''}\nEmail: ${d.get('email')}\nPhone (optional): ${d.get('phone')||''}\nPreferred date: ${date}\nPreferred time: ${time} Saskatchewan time\nWhat I want to automate: ${d.get('topic')}\n\nPlease confirm if this time works.\n`);
  msg.textContent='Opening your email app with the request ready to send. Your consultation is confirmed only after Northloop replies.';
  location.href=`mailto:jaiscollins.ai@gmail.com?subject=${subject}&body=${body}`;
});
const dateInput=document.querySelector('#booking-date');if(dateInput)dateInput.min=new Date().toISOString().slice(0,10);
