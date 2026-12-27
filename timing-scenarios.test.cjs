const assert = require("node:assert/strict");
const {test} = require("node:test");
const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const generator = fs.readFileSync(__dirname + "/sandbox-training.js", "utf8");

function setup() {
  const nodes = {};
  function element() {
    return { value:"", dataset:{}, style:{}, children:[], classList:{toggle(){}},
      addEventListener(){}, setAttribute(){}, append(...items){this.children.push(...items)},
      appendChild(item){this.append(item)}, set textContent(value){this.text=value;this.children=[]},
      get textContent(){return this.text||""} };
  }
  const get=id=>nodes[id] ||= element();
  get("demo-role").value="rn";
  const ctx={document:{getElementById:get,createElement:element},location:{search:""},
    URLSearchParams, console, setInterval(){return 1},clearInterval(){}};
  ctx.window=ctx;
  ctx.billingAreas=require("./billing-areas.js").billingAreas;
  vm.runInNewContext(html.split("<script>").pop().split("</script>")[0],ctx);
  vm.runInNewContext(generator,ctx);
  ctx.demoProviderIdsByRole={provider:["s"],anesthesia:["a"]};
  ctx.demoProviderNames={s:"Dr. Synthetic Surgeon",a:"Dr. Synthetic Anesthesiologist"};
  const patients=Array.from({length:372},(_,i)=>({resourceType:"Patient",id:"fixture-"+i,
    name:[{text:"Sample "+i}],birthDate:"1980-01-01"}));
  ctx.trainingCases=ctx.buildTrainingCases(patients);
  const samples=Object.values(ctx.trainingCases);
  return {ctx,get,samples};
}

test("every complete December day contains all three documentation outcomes for each role",()=>{
  const {ctx,samples}=setup();
  for(let day=0;day<31;day++){
    const cases=samples.slice(day*12,day*12+12);
    for(const role of ["provider","anesthesia","rn"]){
      const reviews=cases.map(c=>{
        const events=ctx.syntheticCaseEvents(c);
        return role==="rn" ? ctx.summarizeChart(c.patient,events,c.encounters) : ctx.reviewCare(events,ctx.careReviews[role]);
      });
      assert.equal(reviews.filter(r=>r.complete&&!r.delayAlert&&!r.shortPacuStayAlert).length,role==="rn"?4:8);
      assert.equal(reviews.filter(r=>r.missing>0).length,2);
      assert.equal(reviews.filter(r=>r.outOfOrder).length,2);
      if(role==="rn"){
        assert.equal(reviews.filter(r=>r.delayAlert).length,2);
        assert.equal(reviews.filter(r=>r.shortPacuStayAlert).length,2);
      }
    }
  }
});

test("unit dashboard filters, colors and chart checkpoint badges reflect actual review results",()=>{
  const {ctx,get,samples}=setup();
  ctx.syntheticWorkspace=true;
  ctx.authorizedSessionClient={state:{tokenResponse:{access_token:"test-only"}}};
  ctx.dashboardMode="unit";
  ctx.activeWorkDate="2026-12-05";
  const day=samples.slice(48,60);
  ctx.dashboardCharts=day.map(c=>ctx.summarizeChart(c.patient,ctx.syntheticCaseEvents(c),c.encounters));
  for(const role of ["provider","anesthesia","rn"]){
    ctx.activeDemoRole=role;
    for(const [filter,expected,status] of [
      ["compliant",role==="rn"?4:8,"Compliant"],["missing",2,"Missing times"],["out-of-order",2,"Out of order"]
    ]){
      get("census-status-filter").value=filter;
      ctx.renderDashboard();
      const rows=get("dashboard-rows").children;
      assert.equal(rows.length,expected);
      assert.ok(rows.every(row=>row.children.some(cell=>cell.children.some(chip=>chip.textContent.includes(status)))));
    }
    for(const [sample,expectedState,expectedLabel] of [
      [day[0],"green","Recorded"],[day[1],"yellow","Missing time"],[day[2],"red","Out of order"]
    ]){
      const events=ctx.syntheticCaseEvents(sample);
      ctx.showRecord(sample.patient,events,null,true,sample.encounters);
      assert.equal(get("patient-status-card").dataset.state,expectedState);
      const groups=get("milestones").children;
      const rows=groups.flatMap(group=>group.children[1].children[0].children);
      assert.ok(rows.some(row=>row.children[2].children.some(chip=>chip.textContent===expectedLabel)));
    }
  }
});

test("authorized resource conversion is unchanged and synthetic cases keep actual timestamps local",()=>{
  const {ctx,samples}=setup();
  const missing=ctx.syntheticCaseEvents(samples[1]);
  assert.equal(missing.filter(e=>!Number.isFinite(e.time)).length,3);
  const real={resourceType:"Observation",code:{text:"Anesthesia Start"},effectiveDateTime:"2026-12-05T07:30:00-06:00"};
  const converted=ctx.eventFromResource("Observation",real);
  assert.equal(converted.time,Date.parse(real.effectiveDateTime));
  assert.equal(converted.rawTime,real.effectiveDateTime);
  assert.equal(ctx.requireAuthorization(),false);
});

test("PACU delay reason remains available when another required time is missing",()=>{
  const {ctx,get,samples}=setup();
  ctx.syntheticWorkspace=true;
  ctx.activeDemoRole="rn";
  ctx.dashboardMode="charge";
  const sample=samples[3];
  const events=ctx.syntheticCaseEvents(sample).filter(e=>e.label!=="Patient OUT of Room");
  const chart=ctx.summarizeChart(sample.patient,events,sample.encounters);
  assert.equal(chart.missing,1);
  assert.equal(chart.delayAlert,true);
  ctx.activeWorkDate=chart.operationDate;
  ctx.dashboardCharts=[chart];
  get("census-status-filter").value="all";
  ctx.renderDashboard();
  const row=get("dashboard-rows").children[0];
  assert.ok(row.children.some(cell=>cell.children.some(child=>child.placeholder==="Enter delay reason")));
});


test("PACU case detail identifies exact missing, reversed and delay times, supports filter and export",()=>{
  const {ctx,get,samples}=setup();
  ctx.syntheticWorkspace=true;
  const charts=samples.slice(0,12).map(c=>({patient:c.patient,encounters:c.encounters,events:ctx.syntheticCaseEvents(c)}));
  const rows=charts.map(ctx.pacuCaseDetails);
  assert.equal(rows[0].issues.length,0);
  assert.equal(rows[0].values.length,ctx.pacuCaseHeaders.length);
  assert.match(rows[1].issues.join(" "),/D\/C Criteria Met-PACU.*unusable timestamp/);
  assert.ok(rows[1].flags.includes(8));
  assert.match(rows[2].issues.join(" "),/PACU End.*occurred before/);
  assert.ok(rows[2].flags.includes(9));
  assert.match(rows[3].issues.join(" "),/over 30 minutes/);
  assert.match(rows[4].issues.join(" "),/under 30 minutes/);
  assert.equal(rows[0].values[12]!=="Not documented",true);
  const missingVerify=ctx.pacuCaseDetails({...charts[0],events:charts[0].events.filter(e=>e.label!=="PACU Chart Complete")});
  assert.match(missingVerify.issues.join(" "),/PACU Chart Complete not documented/);
  const phaseOnly=ctx.pacuCaseDetails({...charts[0],events:charts[0].events.filter(e=>!ctx.pacuPathwayLabels.includes(e.label))});
  assert.equal(phaseOnly.phaseOnly,true);
  assert.equal(phaseOnly.values[6],"Not applicable");
  ctx.reportSourceCharts=charts;
  get("pacu-case-filter").value="all";
  const period={mode:"daily",key:rows[0].day};
  ctx.renderPacuCaseDetails(period);
  assert.equal(get("nurse-detail-rows").children.length,12);
  get("pacu-case-filter").value="review";
  ctx.renderPacuCaseDetails(period);
  const expected=rows.filter(r=>r.issues.length).length;
  assert.equal(get("nurse-detail-rows").children.length,expected);
  let exported;
  ctx.downloadCsv=(rows,name)=>{exported={rows,name};};
  get("export-pacu-detail").onclick();
  assert.equal(exported.rows.length,expected+1);
  assert.equal(exported.rows[0].length,17);
  assert.match(exported.name,/pacu-cases-/);
});


test("sandbox dashboard reports authorized FHIR retrieval without a separate SMART chart",async()=>{
  const {ctx,get}=setup();
  const client={
    state:{serverUrl:"https://launch.smarthealthit.org/v/r4/sim/fixture/fhir",tokenResponse:{access_token:"test-only"}},
    patient:{id:"authorized-fixture",read:async()=>({resourceType:"Patient",id:"authorized-fixture"})},
    user:{read:async()=>({resourceType:"Practitioner",id:"practitioner",name:[{text:"Sample Clinician"}]})},
    request:async query=>{
      const type=query.split("?")[0];
      if(type==="Observation")throw Error("Fixture unavailable");
      return {resourceType:"Bundle",entry:[
        {resource:{resourceType:type,id:"one",subject:{reference:"Patient/authorized-fixture"}}},
        {resource:{resourceType:type,id:"other",subject:{reference:"Patient/another-fixture"}}}
      ]};
    }
  };
  await assert.rejects(ctx.collectAuthorizedFhirSummary(client),/authorization is required/);
  ctx.authorizedSessionClient=client;
  const summary=await ctx.collectAuthorizedFhirSummary(client);
  assert.equal(summary.counts.Procedure,"1");
  assert.equal(summary.counts.Observation,"unavailable");
  assert.equal(summary.counts.Encounter,"1");
  assert.equal(summary.clinician,"Sample Clinician");
  assert.match(get("sandbox-signin-status").textContent,/SMART sandbox authorization complete/);
  assert.doesNotMatch(get("sandbox-signin-status").textContent,/Sample Clinician/);
  assert.match(get("sandbox-fhir-summary").textContent,/SMART authorization active · Authorized sample record/);
  assert.doesNotMatch(get("sandbox-fhir-summary").textContent,/Sample Clinician/);
  assert.match(get("sandbox-fhir-summary").textContent,/Observation: unavailable/);
  assert.equal(get("sandbox-fhir-summary").hidden,false);
  assert.equal(ctx.activePatientSnapshot,null);
  assert.equal(ctx.clientContext,undefined);
  ctx.sessionStorage={getItem:key=>({ "perioppulse.sandboxRole":"rn","perioppulse.workDate":"2026-12-05" }[key]||null)};
  await ctx.openAuthorizedWorkspace(client);
  assert.equal(get("provider-entry").hidden,false);
  assert.equal(get("app").hidden,true);
  assert.equal(get("demo-rn").value,"");
  assert.equal(get("work-date").value,"2026-12-05");
  get("work-date").checkValidity=()=>true;
  ctx.loadSyntheticExample();
  assert.equal(get("app").hidden,true);
  assert.match(get("signin-status").textContent,/Choose a staff member/);
  get("demo-role").value="rn";
  get("demo-rn").value="rn-pacu";
  ctx.loadSyntheticExample();
  assert.match(get("dashboard-subtitle").textContent,/Maya Patel/);
  assert.doesNotMatch(get("sandbox-fhir-summary").textContent,/Sample Clinician/);
  get("demo-role").value="provider";
  get("demo-provider").value="s";
  ctx.loadSyntheticExample();
  assert.match(get("dashboard-subtitle").textContent,/Dr\. Synthetic Surgeon/);
  assert.doesNotMatch(get("sandbox-fhir-summary").textContent,/Sample Clinician/);
  assert.doesNotMatch(html,/id="view-smart-chart"|id="return-simulation"/);
});


test("staff workspaces start with assigned patients, with explicit unit and charge census views",()=>{
  const {ctx,get}=setup();
  ctx.authorizedSessionClient={state:{tokenResponse:{access_token:"test-only"}}};
  ctx.demoProviderIdsByRole={provider:["s","s2"],anesthesia:["a","a2"]};
  ctx.demoProviderNames={s:"Surgeon One",s2:"Surgeon Two",a:"Anesthesia One",a2:"Anesthesia Two"};
  get("work-date").value="2026-12-05";
  get("work-date").checkValidity=()=>true;
  const rows=()=>get("dashboard-rows").children;
  function enter(role,staff){
    get("demo-role").value=role;
    get(role==="rn"?"demo-rn":"demo-provider").value=staff;
    ctx.loadSyntheticExample();
  }
  for(const nurse of ["rn-pacu","rn-recovery"]){
    enter("rn",nurse);
    assert.equal(ctx.dashboardMode,"provider");
    assert.equal(rows().length,2);
    assert.ok(rows().every(row=>row.children[4].textContent===ctx.demoNurseNames[nurse]));
    assert.match(get("dashboard-subtitle").textContent,new RegExp(ctx.demoNurseNames[nurse].split(" · ")[0]));
    assert.equal(get("charge-view").hidden,true);
    ctx.setDashboardMode("unit");
    assert.equal(rows().length,12);
    ctx.setDashboardMode("provider");
    assert.equal(rows().length,2);
  }
  for(const [role,ids] of [["provider",["s","s2"]],["anesthesia",["a","a2"]]]){
    for(const id of ids){
      enter(role,id);
      assert.equal(ctx.dashboardMode,"provider");
      const assigned=ctx.scopedDashboardCharts().filter(c=>c.operationDate==="2026-12-05");
      assert.equal(assigned.length,6);
      assert.ok(assigned.every(c=>c.doctorId===id));
      assert.equal(rows().length,6);
      ctx.setDashboardMode("unit");
      assert.equal(rows().length,12);
    }
  }
  enter("rn","rn-charge");
  assert.equal(ctx.dashboardMode,"charge");
  assert.equal(rows().length,12);
  assert.equal(get("provider-view").hidden,false);
  ctx.setDashboardMode("provider");
  assert.equal(rows().length,2);
  ctx.setDashboardMode("charge");
  assert.equal(rows().length,12);
});
