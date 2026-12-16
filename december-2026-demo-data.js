/* December 2026 fictional training census. These records are generated locally
   for testing only; they are not real patients and are never sent to an EHR. */
(function () {
  var names = [
    "Belle","The Beast","Lumiere","Cogsworth","Mrs. Potts","Chip","Gaston","Maurice",
    "Plumette","LeFou","Philippe","Madame Wardrobe","The Enchanted Rose","Fifi",
    "Monsieur D'Arque","Chef Bouche","Village Resident 16","Village Resident 17",
    "Village Resident 18","Village Resident 19","Village Resident 20","Village Resident 21",
    "Village Resident 22","Village Resident 23","Village Resident 24","Village Resident 25",
    "Village Resident 26","Village Resident 27","Village Resident 28","Village Resident 29",
    "Village Resident 30"
  ];
  var cases = {};
  names.forEach(function (name, index) {
    var day = index + 1;
    var key = "december-2026-" + String(day).padStart(2, "0");
    var date = "2026-12-" + String(day).padStart(2, "0");
    var patientId = "december-2026-patient-" + String(day).padStart(2, "0");
    var anchor = date + "T10:00:00-06:00";
    var patient = {
      resourceType: "Patient", id: patientId, active: true, gender: "unknown",
      birthDate: "1980-01-01",
      identifier: [{use:"usual",type:{text:"Medical record number"},value:"DEMO-2026-" + String(day).padStart(4,"0")}],
      name: [{use:"official",text:name}],
      meta: {tag:[{system:"https://example.invalid/demo",code:"synthetic",display:"Synthetic training record"}]}
    };
    var procedure = {
      resourceType:"Procedure", id:key+"-procedure", status:"completed",
      code:{text:"Outpatient procedure (synthetic training case)"},
      subject:{reference:"Patient/"+patientId}, performedDateTime:anchor,
      performer:[{actor:{display:"Dr. Avery Morgan · Procedure Surgeon (synthetic)"}}],
      meta:{tag:[{system:"https://example.invalid/demo",code:"synthetic"}]}
    };
    function observation(number, label, clock, performer) {
      return {
        resourceType:"Observation", id:key+"-observation-"+number, status:"final",
        code:{text:label}, subject:{reference:"Patient/"+patientId},
        effectiveDateTime:date+"T"+clock+":00-06:00",
        performer:[{display:performer+" (synthetic)"}],
        meta:{tag:[{system:"https://example.invalid/demo",code:"synthetic"}]}
      };
    }
    var observations = [
      observation(1,"Anesthesia pre-operative assessment","08:30","Dr. Avery Morgan · Anesthesiologist"),
      observation(2,"Anesthesia start","09:15","Dr. Avery Morgan · Anesthesiologist"),
      observation(3,"General anesthesia induction","09:30","Dr. Avery Morgan · Anesthesiologist"),
      observation(4,"Surgical incision","09:45","Nurse Shelly · Circulating RN"),
      observation(5,"Skin closure","10:45","Dr. Coral Reef · Procedure Surgeon"),
      observation(6,"Anesthesia end","10:55","Dr. Avery Morgan · Anesthesiologist"),
      observation(7,"Out of operating room","11:00","Nurse Shelly · Circulating RN"),
      observation(8,"Arrival in post-anesthesia care unit (PACU)","11:15","Nurse Marina · PACU RN"),
      observation(9,"PACU discharge criteria met","12:00","Nurse Marina · PACU RN"),
      observation(10,"Out of PACU", index % 6 === 3 ? "12:45" : "12:20","Nurse Marina · PACU RN")
    ];
    cases[key] = {key:key,alias:name,anchor:anchor,patient:patient,procedure:procedure,observations:observations,
      monthlyDemo:true,source:{generator:"PeriopPulse synthetic training generator",month:"2026-12",day:day}};
  });
  window.SYNTHEA_DEMO_CASES = Object.assign({}, window.SYNTHEA_DEMO_CASES || {}, cases);
  window.DECEMBER_2026_DEMO_CASE_KEYS = Object.keys(cases);
})();
/* Full-year synthetic cases: eight providers per month, plus a second December roster. */
(function(){
  var providers=["Dr. Mark Greene","Dr. John Carter","Dr. Kerry Weaver","Dr. Peter Benton","Dr. Meredith Grey","Dr. Miranda Bailey","Dr. Derek Shepherd","Dr. Cristina Yang"];
  var nurses=["Nurse Marina · PACU RN","Nurse Shelly · Circulating RN","Nurse Coral · PACU RN","Nurse Finn · Recovery RN","Nurse Dory · Float RN","Nurse Tiana · Charge RN"];
  var names=["Rose","Ash","Willow","Robin","Hazel","River","Sky","Fern"];
  var cases={}, existing=Object.keys(window.SYNTHEA_DEMO_CASES).length;
  for(var month=1;month<=12;month++){
    for(var i=0;i<8;i++){
      var index=existing+Object.keys(cases).length;
      var provider=providers[index%8], nurse=nurses[index%6];
      var day=month===12?15:12;
      var date="2026-"+String(month).padStart(2,"0")+"-"+day;
      var key="annual-2026-"+month+"-"+i, id=key+"-patient";
      var offset=(month>=4&&month<=10)||(month===3&&day>=8)?"-05:00":"-06:00";
      var start=360+i*25;
      function stamp(minutes){var t=start+minutes;return date+"T"+String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")+":00"+offset;}
      var patient={resourceType:"Patient",id:id,active:true,name:[{use:"official",text:names[i]+" Training "+String(month).padStart(2,"0")}],identifier:[{type:{text:"Medical record number"},value:"DEMO-Y26-"+month+"-"+i}],meta:{tag:[{code:"synthetic"}]}};
      var procedure={resourceType:"Procedure",id:key+"-procedure",status:"completed",code:{text:"Synthetic outpatient procedure"},subject:{reference:"Patient/"+id},performedPeriod:{start:stamp(105),end:stamp(170)},performer:[{actor:{display:provider}}]};
      var timeline=[
        ["In Facility",0,nurse],["In Pre-Procedure",10,nurse],["Nurse Prep Complete",30,nurse],["IR MD Ready",35,provider],["Anesthesia MD Ready",40,provider],["Room Setup Complete",45,nurse],["Pre-Procedure Complete",50,nurse],["Equipment Check",55,provider],["In Room/Procedure Room",60,nurse],["Anesthesia Start",65,provider],["Induction",75,provider],["Anesthesia Ready",85,provider],["Procedure Start",105,provider],["Physician Start",105,provider],["Incision",110,provider],["Closing",160,provider],["Physician End",170,provider],["Procedure End",170,provider],["Extubation/SGA removal",175,provider],["Anesthesia End",180,provider],["Patient OUT of Room",185,nurse],["Room Cleanup Complete",200,nurse],["In PACU",190,nurse],["PACU Ready for Anesthesiologist",200,nurse],["D/C Criteria Met-PACU/Higher Level of Care",235,nurse],["PACU End",250,nurse],["In Phase II",255,nurse],["Phase II Ready for Anesthesiologist",265,nurse],["D/C Criteria Met-Ph II",290,nurse],["Out of Phase II",300,nurse],["PACU Chart Complete",305,nurse]
      ];
      var observations=timeline.map(function(e,j){return {resourceType:"Observation",id:key+"-event-"+j,status:"final",code:{text:e[0]},subject:{reference:"Patient/"+id},effectiveDateTime:stamp(e[1]),performer:[{display:e[2]+" (synthetic)"}]};});
      cases[key]={key:key,alias:patient.name[0].text,anchor:stamp(105),patient:patient,procedure:procedure,observations:observations,monthlyDemo:true,source:{generator:"Full-year fictional training census",month:date.slice(0,7)}};
    }
  }
  window.SYNTHEA_DEMO_CASES=Object.assign({},window.SYNTHEA_DEMO_CASES,cases);
})();

/* Expanded daily December census: eleven additional fictional cases per day. */
(function(){
 var cases={}, names=["Belle","Beast","Lumiere","Cogsworth","Mrs. Potts","Chip","Gaston","Maurice","Plumette","LeFou","Philippe"], doctors=["Dr. Mark Greene","Dr. John Carter","Dr. Kerry Weaver","Dr. Peter Benton","Dr. Meredith Grey","Dr. Miranda Bailey","Dr. Derek Shepherd","Dr. Cristina Yang"], nurses=["Nurse Marina","Nurse Coral","Nurse Finn","Nurse Dory","Nurse Tiana","Nurse Shelly"];
 for(var day=1;day<=31;day++)for(var i=0;i<11;i++){
  var date="2026-12-"+String(day).padStart(2,"0"),key="dec-expanded-"+day+"-"+i,id=key+"-patient",room=i%4+1,start=360+Math.floor(i/4)*160+(i%4)*10,doctor=doctors[(day+i)%8],rn=nurses[(day+i)%6]+" · PACU RN";
  function stamp(m){var t=start+m;return date+"T"+String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")+":00-06:00";}
  var patient={resourceType:"Patient",id:id,active:true,name:[{text:names[i]+" Training "+day}],identifier:[{type:{text:"Medical record number"},value:"DEMO-DEC-"+day+"-"+i}],meta:{tag:[{code:"synthetic"}]}};
  var procedure={resourceType:"Procedure",id:key+"-procedure",status:"completed",code:{text:["Biopsy","Lumpectomy","Endoscopy","Excision"][i%4]},subject:{reference:"Patient/"+id},performedPeriod:{start:stamp(75),end:stamp(115)},performer:[{actor:{display:doctor}}]};
  var timeline=[["In Facility",0],["Send for Patient",5],["In Pre-Procedure",10],["Nurse Prep Complete",25],["Pre-Procedure Complete",30],["OR Ready",35],["Ready for Procedure",35],["Equipment Check",40],["In Room/Procedure Room",45],["Anesthesia Start",50],["Induction",55],["Anesthesia Ready",65],["Procedure Start",75],["Incision",80],["Closing",110],["Procedure End",115],["Extubation/SGA removal",120],["Anesthesia End",125],["Patient OUT of Room",130],["Room Cleanup Complete",145],["In PACU",135],["PACU Ready for Anesthesiologist",145],["D/C Criteria Met-PACU/Higher Level of Care",i===2?150:180],["PACU End",i===3?225:i===5?170:195],["PACU Chart Complete",230]];
  if(i%3===0)timeline.push(["In Phase II",200],["Phase II Ready for Anesthesiologist",205],["D/C Criteria Met-Ph II",220],["Out of Phase II",225]);
  if(i===4)timeline=timeline.filter(function(e){return e[0]!=="PACU Chart Complete";});
  if(i===6)timeline=timeline.filter(function(e){return e[0]!=="Equipment Check";});
  var observations=timeline.map(function(e,j){return {resourceType:"Observation",id:key+"-event-"+j,status:"final",code:{text:e[0]},subject:{reference:"Patient/"+id},effectiveDateTime:stamp(e[1]),performer:[{display:/anesthesia|induction|incision|closing|procedure start|procedure end/i.test(e[0])?doctor:rn}]};});
  var encounter={resourceType:"Encounter",id:key+"-encounter",status:"finished",subject:{reference:"Patient/"+id},period:{start:stamp(0),end:stamp(230)},location:[{location:{display:"OR "+room}},{location:{display:"PACU "+(i+1)}}],participant:[{type:[{text:"Surgeon"}],individual:{display:doctor}},{type:[{text:"PACU RN"}],individual:{display:rn}}]};
  cases[key]={key:key,alias:patient.name[0].text,anchor:stamp(75),patient:patient,procedure:procedure,observations:observations,encounters:[encounter],monthlyDemo:true,source:{generator:"Expanded fictional daily census",month:"2026-12",day:day}};
 }
 window.SYNTHEA_DEMO_CASES=Object.assign({},window.SYNTHEA_DEMO_CASES,cases);
 window.DECEMBER_2026_DEMO_CASE_KEYS=(window.DECEMBER_2026_DEMO_CASE_KEYS||[]).concat(Object.keys(cases));
})();
