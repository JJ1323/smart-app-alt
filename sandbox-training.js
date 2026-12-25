// Public SMART R4 demographics only. Never send a SMART token to this endpoint.
async function sandboxRoster() {
  const origin="https://r4.smarthealthit.org";
  let url=origin+"/Patient?_count=250&_elements=id,name,gender,birthDate,deceased,active";
  const patients=new Map(), visited=new Set();
  while(url && patients.size<372) {
    if(new URL(url).origin!==origin || visited.has(url) || visited.size>=12) throw Error("Unexpected sandbox pagination.");
    visited.add(url);
    const response=await fetch(url,{headers:{Accept:"application/fhir+json"},credentials:"omit",
      redirect:"error",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(25000)});
    if(!response.ok) throw Error("SMART sandbox returned HTTP "+response.status);
    const bundle=await response.json();
    if(bundle.resourceType!=="Bundle")throw Error("Expected a SMART patient bundle.");
    for(const entry of bundle.entry||[]) {
      const p=entry.resource;
      if(!p || p.resourceType!=="Patient" || !/^[a-zA-Z0-9.-]{1,64}$/.test(p.id||"") ||
         p.active===false || p.deceasedBoolean || p.deceasedDateTime || !p.birthDate ||
         p.birthDate>="2026" || !p.name || !p.name.some(n=>n.text||n.family))continue;
      patients.set(p.id,{resourceType:"Patient",id:p.id,name:p.name,birthDate:p.birthDate,gender:p.gender});
    }
    const next=(bundle.link||[]).find(link=>link.relation==="next");
    url=next ? new URL(next.url,url).href : "";
  }
  if(!patients.size)throw Error("No eligible SMART sandbox patients returned.");
  return Array.from(patients.values()).sort((a,b)=>a.id.localeCompare(b.id)).slice(0,372);
}

async function sandboxDoctors() {
  const response=await fetch("https://r4.smarthealthit.org/Practitioner?_sort=given&_count=100&_elements=id,name,active,qualification", {
    headers:{Accept:"application/fhir+json"}, credentials:"omit", redirect:"error",
    referrerPolicy:"no-referrer",signal:AbortSignal.timeout(25000)
  });
  if(!response.ok)throw Error("SMART doctor lookup returned HTTP "+response.status);
  const bundle=await response.json();
  const doctors=new Map(), names=new Set();
  for(const entry of bundle.entry||[]) {
    const p=entry.resource;
    if(!p || p.resourceType!=="Practitioner" || !/^[a-zA-Z0-9.-]{1,64}$/.test(p.id||"") ||
       p.active===false || doctors.has(p.id))continue;
    const name=(p.name||[]).find(n=>n.use==="official")||(p.name||[])[0];
    if(!name)continue;
    const full=(name.text||[...(name.given||[]),name.family].join(" ")).trim();
    const title=[...(name.prefix||[]),full].join(" ");
    const physician=(p.qualification||[]).some(q=>q.code?.coding?.some(c=>["MD","DO"].includes(c.code)));
    if(!full || (!physician && !/\bDr\.?\s/i.test(title)))continue;
    const display="Dr. "+full.replace(/^Dr\.?\s+/i,"");
    if(names.has(display))continue;
    names.add(display);
    doctors.set(p.id,{id:p.id,display});
    if(doctors.size===20)break;
  }
  if(doctors.size<2)throw Error("The SMART sandbox did not return enough doctors. Please retry.");
  return Array.from(doctors.values());
}

// Patients and doctors come from FHIR. Roles, events and nurse names are simulated.
function buildTrainingCases(patients) {
  const cases=Object.create(null);
  const nurseIds=Object.keys(demoNurseNames);
  if(!patients.length)throw Error("No sandbox patients available");
  const roster=patients.slice(0,372);
  roster.forEach(function(patient,index){
      const id=patient.id, key="sandbox-"+id;
      const surgeonIds=demoDoctorIds("provider"), anesthesiaIds=demoDoctorIds("anesthesia");
      const provider=demoProviderNames[surgeonIds[index%surgeonIds.length]];
      const anesthesia=demoProviderNames[anesthesiaIds[index%anesthesiaIds.length]];
      const nurse=demoNurseNames[nurseIds[index%nurseIds.length]];
      const day=new Date(2026,11,Math.floor(index/12)+1,12);
      const date=localDateValue(day);
      const start=360+Math.floor((index%12)/4)*180+(index%4)*10;
      function stamp(offset) {
        const t=new Date(day);
        t.setHours(0,start+offset,0,0);
        const zone=-t.getTimezoneOffset();
        const pad=n=>String(n).padStart(2,"0");
        return date+"T"+t.toTimeString().slice(0,8)+(zone<0?"-":"+")+pad(Math.floor(Math.abs(zone)/60))+":"+pad(Math.abs(zone)%60);
      }
      var procedure={trainingRole:"provider",resourceType:"Procedure",id:key+"-procedure",status:"completed",code:{text:"Simulated outpatient procedure"},subject:{reference:"Patient/"+id},performedPeriod:{start:stamp(105),end:stamp(170)},performer:[{actor:{display:provider}}]};
      var timeline=[
        ["In Facility",0,nurse],["In Pre-Procedure",10,nurse],["Nurse Prep Complete",30,nurse],["IR MD Ready",35,provider],["Anesthesia MD Ready",40,anesthesia],["Room Setup Complete",45,nurse],["Pre-Procedure Complete",50,nurse],["Equipment Check",55,anesthesia],["In Room/Procedure Room",60,nurse],["Anesthesia Start",65,anesthesia],["Induction",75,anesthesia],["Anesthesia Ready",85,anesthesia],["Procedure Start",105,provider],["Physician Start",105,provider],["Incision",110,provider],["Closing",160,provider],["Physician End",170,provider],["Procedure End",170,provider],["Extubation/SGA removal",175,anesthesia],["Anesthesia End",180,anesthesia],["Patient OUT of Room",185,nurse],["Room Cleanup Complete",200,nurse],["In PACU",190,nurse],["PACU Ready for Anesthesiologist",200,nurse],["D/C Criteria Met-PACU/Higher Level of Care",235,nurse],["PACU End",250,nurse],["In Phase II",255,nurse],["Phase II Ready for Anesthesiologist",265,nurse],["D/C Criteria Met-Ph II",290,nurse],["Out of Phase II",300,nurse],["PACU Chart Complete",305,nurse]
      ];
      // Rotate validation scenarios within every day's census. Only synthetic
      // timestamps are changed; the actual authorized SMART chart is untouched.
      const scenario=index%6;
      function setOffset(label,offset) {
        const item=timeline.find(event=>event[0]===label);
        if(item)item[1]=offset;
      }
      if(scenario===1) {
        setOffset("Closing",null);
        setOffset("Anesthesia Start",null);
        setOffset("D/C Criteria Met-PACU/Higher Level of Care",null);
      } else if(scenario===2) {
        setOffset("Closing",100);  // before incision (110)
        setOffset("Induction",60);  // before anesthesia start (65)
        setOffset("PACU End",225);  // before discharge criteria (235)
      } else if(scenario===3) {
        setOffset("PACU End",285); // 50 minutes after discharge criteria
        timeline.forEach(function(item){
          if(["In Phase II","Phase II Ready for Anesthesiologist","D/C Criteria Met-Ph II","Out of Phase II","PACU Chart Complete"].includes(item[0]))item[1]+=35;
        });
      } else if(scenario===4) {
        setOffset("D/C Criteria Met-PACU/Higher Level of Care",210); // 20 minutes after PACU in
        setOffset("PACU End",225);
      }
      const recoveryExtension=scenario===3?35:0;
      // Optional recovery transportation for demo cases, with distinct request and arrival staff.
      if(index%3===0){
        const transporter=["Transporter Jordan Ellis","Transporter Avery Reed","Transporter Morgan Lee","Transporter Casey Nguyen"][Math.floor(index/3)%4];
        timeline.push(["Transportation Request Placed",292+recoveryExtension,nurse],["Transportation Arrival Time",297+recoveryExtension,transporter]);
      }
      var observations=timeline.map(function(e,j){return {trainingRole:e[2]===provider?"provider":e[2]===anesthesia?"anesthesia":null,resourceType:"Observation",id:key+"-event-"+j,status:"final",code:{text:e[0]},subject:{reference:"Patient/"+id},effectiveDateTime:Number.isFinite(e[1])?stamp(e[1]):undefined,performer:[{display:e[2]+" (synthetic)"}]};});
      // Independent scheduled duration estimates for demonstration only, not derived from actual chart times.
      const expectedORMinutes=[100,115,125,140,150,120,135][index%7];
      cases[key]={key,patient,procedure,observations,anchor:stamp(105),expectedORMinutes,encounters:[{resourceType:"Encounter",id:key+"-encounter",status:"finished",subject:{reference:"Patient/"+id},period:{start:stamp(0),end:stamp(305+recoveryExtension)},location:[{location:{display:"OR "+(index%4+1)}},{location:{display:"PACU "+(index%12+1)}}],participant:[{type:[{text:"Surgeon"}],individual:{display:provider}},{type:[{text:"Anesthesiologist"}],individual:{display:anesthesia}},{type:[{text:"PACU RN"}],individual:{display:nurse}}]}]};
  });
  return cases;
}
