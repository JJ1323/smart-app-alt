// Offline synthetic-only overnight billing demonstration. Never reads EHR or browser data.
import helpers from '../billing-areas.js';
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const ctx={window:{}};
vm.runInNewContext(fs.readFileSync('december-2026-demo-data.js','utf8'),ctx);
const day=process.argv[2]||new Date(Date.now()-86400000).toLocaleDateString('en-CA',{timeZone:'America/Chicago'});
if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||new Date(day+'T12:00:00Z').toISOString().slice(0,10)!==day)throw Error('Invalid report date');
const cases=Object.values(ctx.window.SYNTHEA_DEMO_CASES).filter(c=>c.anchor.slice(0,10)===day);
const aliases=[['Patient OUT of Room','Out of operating room'],['In PACU','Arrival in post-anesthesia care unit (PACU)'],['PACU Ready for Anesthesiologist'],['D/C Criteria Met-PACU/Higher Level of Care','PACU discharge criteria met'],['PACU End','Out of PACU'],['In Phase II'],['D/C Criteria Met-Ph II'],['Out of Phase II'],['PACU Chart Complete']];
const headers=['Patient Name','MRN','OR / Run','RN','Out of Room Time','PACU In Time','PACU Ready for Anesthesiologist','DC Met Time','PACU End Time','Phase II In','Phase II DC Met','Phase II End','Chart Verify','Documentation readiness','Review details',...helpers.billingAreas.headers,'Source'];
const rows=cases.map(c=>{
 const times=aliases.map(a=>c.observations.find(o=>a.some(l=>l.toLowerCase()===o.code.text.toLowerCase()))?.effectiveDateTime);
 const issues=[]; const pacu=!!(times[1]||times[3]||times[4]),phase=!!(times[5]||times[6]||times[7]);
 const required=new Set([0,8]);if(pacu)[1,2,3,4].forEach(i=>required.add(i));if(phase)[5,6,7].forEach(i=>required.add(i));if(!pacu&&!phase)issues.push('Recovery pathway missing');
 for(const i of required)if(!times[i])issues.push(aliases[i][0]+' not documented');
 for(const path of [pacu?[0,1,3,4,8]:[],phase?[0,5,6,7,8]:[]]){let last=null;for(const i of path){if(!times[i])continue;const t=Date.parse(times[i]);if(last!==null&&t<last)issues.push(aliases[i][0]+' out of order');last=t;}}
 if(times[1]&&times[3]&&Date.parse(times[3])-Date.parse(times[1])<1800000)issues.push('PACU to DC Met under 30 minutes');
 if(times[3]&&times[4]&&Date.parse(times[4])-Date.parse(times[3])>1800000)issues.push('Discharge delay: verify reason');
 const areas=helpers.billingAreas.check(label=>{
   const index=aliases.findIndex(a=>a[0]===label);
   const raw=index>=0?times[index]:c.observations.find(o=>o.code.text.toLowerCase()===label.toLowerCase())?.effectiveDateTime;
   return Date.parse(raw);
 },time=>new Intl.DateTimeFormat('en-GB',{timeZone:'America/Chicago',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(time));
 issues.push(...areas.issues);
 return [c.patient.name[0].text,c.patient.identifier[0].value,'Not recorded',c.observations.find(o=>aliases[1].includes(o.code.text))?.performer?.[0]?.display||'Not recorded',...times.map(t=>t?new Intl.DateTimeFormat('en-GB',{timeZone:'America/Chicago',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(t)):'Not Documented'),issues.length?'Needs review':'Documentation checks passed',issues.join('; '),...areas.values,'SYNTHETIC ONLY'];
});
assert(rows.every(r=>r.length===headers.length));
const csv=[headers,...rows].map(r=>r.map(v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n');
fs.mkdirSync('billing-output',{recursive:true});fs.writeFileSync('billing-output/billing-'+day+'.csv','\uFEFF'+csv);
fs.writeFileSync('billing-output/summary.json',JSON.stringify({date:day,source:'synthetic only',charts:rows.length,needsReview:rows.filter(r=>r[13]==='Needs review').length,empty:!rows.length},null,2));
console.log('Synthetic report generated: '+day+'; '+rows.length+' charts');
