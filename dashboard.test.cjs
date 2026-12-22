const assert = require("node:assert/strict");
const vm = require("node:vm");
const html = require("node:fs").readFileSync(__dirname + "/index.html", "utf8");
const nodes = {};
function element() {
  return { checkValidity(){return true}, get lastElementChild(){return this.children.at(-1)}, value:"", dataset:{}, style:{}, classList:{toggle(){},add(){},remove(){}},
    listeners:{}, addEventListener(type,fn){this.listeners[type]=fn},
    set textContent(value){this.text=value;this.children=[]}, get textContent(){return this.text},
    setAttribute(){}, children:[],
    append(...items){this.children.push(...items)}, appendChild(item){this.append(item)} };
}
const get = id => nodes[id] ||= element();
Object.assign(get("staff-report-role"),{value:"provider",selectedIndex:0,options:[{text:"Surgeon"}]});
const {billingAreas}=require("./billing-areas.js");
const app = {billingAreas,setInterval(){return 1},clearInterval(){},document:{getElementById:get, createTextNode:text=>text,createElement:element, querySelectorAll:()=>[]},
  location:{search:""}, URLSearchParams, console};
app.window = app;
vm.runInNewContext(html.split("<script>").pop().split("</script>")[0], app);
const event = (label,time) => ({label,time,rawTime:new Date(time).toISOString(),endTime:NaN});
const surgery = app.careReviews.provider.labels.map((label,i)=>event(label,[25,35,40,50,55,70,75][i]));
const anesthesia = app.careReviews.anesthesia.labels.map((label,i)=>event(label,[10,15,20,30,32,35,40,50,55,58,60][i]));
const recovery = [event("In PACU",80),event("DC criteria met",3600000),event("PACU End",7200000)];
const events = [...surgery,...anesthesia.filter(a=>!surgery.some(s=>s.label===a.label)),...recovery];
const patient = {id:"test"};
const chart = app.summarizeChart(patient,events,[]);
assert.equal(chart.delayAlert,true);
app.activeWorkDate=chart.operationDate;
app.dashboardCharts = [chart];
app.dashboardMode = "unit";
get("census-status-filter").value = "all";
for (const role of ["provider","anesthesia"]) {
  const review = app.careReviews[role];
  const own = role === "provider" ? surgery : anesthesia;
  const other = role === "provider" ? anesthesia : surgery;
  const check = list => app.reviewCare(list,review);
  assert.equal(check(events).complete,true);
  assert.equal(check([...own,...other.filter(e=>!review.labels.includes(e.label)).map(e=>event(e.label,-e.time)),...recovery]).complete,true);
  assert.equal(check(own.slice(1)).missing,1);
  assert.equal(check(own.map(e=>event(e.label,-e.time))).outOfOrder,true);
  assert.equal(check([{...own[0],endTime:0}]).outOfOrder,true);
  app.activeDemoRole = role;
  app.renderDashboard();
  assert.equal(get("dashboard-rows").children.at(-1).className,"row-good");
  assert.equal(get("timing-heading").textContent,review.title+" times");
  app.showRecord(patient,events,null,false);
  assert.equal(get("patient-status-card").dataset.state,"green");
  assert.doesNotMatch(get("status-detail").textContent,/PACU/);
  assert.equal(get("milestones").children.at(-1).children[0].textContent,review.title);
}
assert.equal(chart.delayAlert,true);
app.activeDemoRole = "rn";
app.renderDashboard();
assert.equal(get("timing-heading").textContent,"PACU timing");
assert.equal(get("dashboard-rows").children.at(-1).className,"row-warning");

require("node:test")("Monthly validation stays inside the collapsed review", async () => {
  const day = "2026-12-01";
  get("report-day").value = day;
  get("report-date").value = "2026-12";
  app.chartOperationDate = () => day;
  app.reportNurseForChart = () => ({name:"Test nurse"});
  const charts = Array.from({length:31}, () => chart);
  charts[0] = {...chart, events:[event("Patient OUT of Room",100),event("In PACU",50)]};
  app.reportSources = async () => charts;
  app.loadDailyReport();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(get("report-status").textContent,"");
  assert.equal(get("quality-review").open,false);
  assert.equal(get("quality-review").hidden,false);
  assert.equal(get("quality-rows").children.length,1);
  const details = get("quality-rows").children[0].children[3].textContent;
  assert.match(details,/occurred before/);
  assert.match(details,/Missing times: .*PACU End/);
  assert.equal(get("hourly-report-rows").children.length,24);
  for (const id of ["nurse-detail-rows","daily-patient-report-rows"]) {
    assert.equal(get(id).children.length,31);
    assert.ok(get(id).children.every(row => !row.className));
  }
  assert.equal(app.operationRows[0].status,"Out of order");
  assert.equal(get("export-nurse").disabled,false);
  assert.equal(get("export-billing").disabled,false);
});

require("node:test")("Operation day and nurse period work independently across months", async () => {
  const make = (date,nurse,hour) => {
    const start = new Date(date+"T00:00:00").getTime()+hour*3600000;
    return {patient,date,nurse,events:[event("In PACU",start),event("PACU End",start+3600000)]};
  };
  const records = [make("2026-12-01","A",9), make("2026-12-02","A",10),
    make("2027-01-01","A",12),make("2027-01-01","B",14)];
  app.reportSources = async () => records;
  app.chartOperationDate = row => row.date;
  app.reportNurseForChart = row => ({name:row.nurse});
  get("report-day").value="2026-12-01";
  get("report-date").value="2026-12";
  get("nurse-period").value="daily";
  await app.loadDailyReport();
  const hourly = (hour,col) => get("hourly-report-rows").children[hour].children[col].textContent;
  assert.equal(hourly(9,1),"1");
  get("report-day").value="2027-01-01";
  get("report-day").listeners.input();
  assert.equal(get("flow-day").textContent,"2027-01-01 · 2 patients");
  assert.equal(hourly(9,1),"0");
  assert.equal(hourly(12,1),"1");
  assert.equal(hourly(15,2),"1");
  assert.equal(app.nurseMetrics().length,2);
  get("nurse-report-filter").value="A";
  get("nurse-report-filter").listeners.change();
  assert.equal(app.nurseMetrics()[0][1],1);
  assert.equal(get("nurse-detail-rows").children.length,1);
  assert.equal(get("daily-patient-report-rows").children.length,2);
  let csv;
  app.Blob=Blob;
  app.URL={createObjectURL(blob){csv=blob.text();return "blob:test"},revokeObjectURL(){}};
  app.document.body=element();
  app.document.createElement=()=>({...element(),click(){},remove(){}});
  get("export-nurse").listeners.click();
  assert.match(await csv,/"daily","2027-01-01","A","1"/);
  get("nurse-period").value="monthly";
  get("nurse-period").listeners.change();
  assert.equal(get("nurse-detail-rows").children.length,1);
  assert.equal(app.nurseMetrics()[0][1],2);
  get("export-nurse").listeners.click();
  assert.match(await csv,/"monthly","2026-12","A","2","2 h 0 min","1 h 0 min"/);
  assert.doesNotMatch(await csv,/MRN|Out of room|PACU End/);
  get("report-day").value="2027-01-03";
  get("report-day").listeners.change();
  assert.equal(get("nurse-detail-rows").children.length,0);
  assert.equal(hourly(12,1),"0");
  assert.equal(app.nurseMetrics()[0][1],2);
});

require("node:test")("Monthly pull includes all nurses, overnight ends and incomplete records", async () => {
  app.activeDemoRole="rn";
  get("report-date").value="2026-12";
  get("report-day").value="2027-01-01";
  get("nurse-report-filter").value="A";
  const arrival=new Date(2026,11,31,23,45).getTime();
  const records=[
    {patient:{name:[{text:"Night"}]},date:"2026-12-31",nurse:"A",events:[event("In PACU",arrival),event("PACU End",arrival+3600000)]},
    {patient:{name:[{text:"Partial"}]},date:"2026-12-10",nurse:"B",events:[event("In PACU",arrival-21*86400000)]},
    {patient:{name:[{text:"Excluded"}]},date:"2027-01-01",nurse:"A",events:[]}
  ];
  app.reportSources=async()=>records;
  app.chartOperationDate=row=>row.date;
  app.reportNurseForChart=row=>({name:row.nurse});
  await app.loadDailyReport();
  assert.equal(get("pull-monthly-pacu").disabled,false);
  let data;
  app.Blob=Blob;
  app.URL={createObjectURL(blob){data=blob.text();return "blob:test"},revokeObjectURL(){}};
  app.document.body=element();
  app.document.createElement=()=>({...element(),click(){},remove(){}});
  get("pull-monthly-pacu").listeners.click();
  const csv=await data;
  assert.match(csv,/"Partial".*"2026-12-10 23:45",""/);
  assert.match(csv,/"Night".*"2026-12-31 23:45","2027-01-01 00:45"/);
  assert.doesNotMatch(csv,/Excluded/);
  assert.match(csv,/"23:00","2","0"/);
  assert.match(csv,/"00:00","0","1"/);
  assert.equal(csv.match(/^"\d\d:00"/gm).length,24);
  get("report-date").value="2026-11";
  await app.loadDailyReport();
  assert.equal(get("pull-monthly-pacu").disabled,true);
});

require("node:test")("Clinician reports count only the role's start and end in their actual local hours", async () => {
  const at = (label,day,hour,minute) => event(label,new Date(2026,11,day,hour,minute).getTime());
  const events = [
    at("Anesthesia MD Ready",31,19,10),at("Anesthesia Start",31,20,5),
    at("Induction",31,21,10),at("In Room/Procedure Room",31,22,5),at("Patient OUT of Room",31,23,58),at("Skin incision",31,22,59),
    at("Skin closure",31,23,50),at("Anesthesia End",32,0,15),at("In PACU",32,1,10)
  ];
  const primary={name:"Assigned",patient,operationDate:"2026-12-31",events};
  app.dashboardCharts=[primary,{...primary,name:"Other",operationDate:"",events:[at("In Room/Procedure Room",8,8,30)]},
    {...primary,name:"January",operationDate:"2027-01-01"}];
  app.chartAssignedToActiveProvider=row=>row===primary;
  app.dashboardMode="provider";
  get("care-month").value="2026-12";
  app.Blob=Blob;
  let data,filename;
  app.URL={createObjectURL(blob){data=blob.text();return "blob:test"},revokeObjectURL(){}};
  app.document.body=element();
  app.document.createElement=()=>({...element(),click(){filename=this.download},remove(){}});
  const pull=async role=>{
    app.activeDemoRole=role;
    get("care-month").listeners.change();
    assert.equal(get("pull-care").disabled,false);
    get("pull-care").listeners.click();
    const csv=await data;
    assert.equal(filename,"monthly-"+(role==="provider"?"surgeon":role)+"-2026-12.csv");
    assert.doesNotMatch(csv,/January|PACU/);
    assert.equal(csv.match(/^"\d\d:00"/gm).length,24);
    return csv;
  };
  const provider=await pull("provider");
  assert.doesNotMatch(provider,/Other|Anesthesia|Induction/);
  assert.match(provider,/"22:00","1","0"/);
  assert.match(provider,/"23:00","0","1"/);
  const anesthesia=await pull("anesthesia");
  assert.doesNotMatch(anesthesia,/Other|Room Cleanup Complete/);
  assert.match(anesthesia,/"Anesthesia MD Ready","Equipment Check","Anesthesia Start","Induction".*"Anesthesia End"/);
  assert.match(anesthesia,/"20:00","1","0"/);
  assert.match(anesthesia,/"00:00","0","1"/);
  assert.equal(anesthesia.match(/^"\d\d:00",.*"1"/gm).length,2);
  app.dashboardMode="unit";
  const unit=await pull("provider");
  assert.match(unit,/"Other".*"2026-12-08 08:30",""/);
  assert.match(unit,/"08:00","1","0"/);
  app.activeDemoRole="rn";
  app.updateCareDownload();
  assert.equal(get("care-report-controls").hidden,true);
  assert.equal(get("pull-care").disabled,true);
});

require("node:test")("Sandbox launches use a separate public client and callback", () => {
  const source = require("node:fs").readFileSync(__dirname+"/launch.html","utf8");
  let options;
  const sandbox = {document:{getElementById:get},URL,btoa,
    location:{href:"https://example.org/app/launch.html"},
    FHIR:{oauth2:{authorize(value){options=value;return Promise.resolve();}}}};
  sandbox.window=sandbox;
  sandbox.sessionStorage={setItem(key,value){assert.equal(value,key==="perioppulse.workDate"?get("work-date").value:"anesthesia")}};
  get("workspace").value="anesthesia";
  vm.runInNewContext(require("node:fs").readFileSync(__dirname+"/smart-config.js","utf8"),sandbox);
  vm.runInNewContext(source.split("<script>").pop().split("</script>")[0],sandbox);
  get("authorize").listeners.click();
  assert.equal(options.iss,"https://launch.smarthealthit.org/v/r4/sim/WzIsIiIsIiIsIkFVVE8iLDAsMCwwLCIiLCIiLCIiLCIiLCIiLCIiLCIiLDAsMSwiIl0/fhir");
  assert.equal(options.redirectUri,"https://example.org/app/index.html");
  assert.match(options.scope,/launch\/patient/);
  assert.match(options.scope,/user\/PractitionerRole\.rs/);
  assert.match(options.scope,/patient\/Encounter\.rs/);
  assert.match(options.scope,/launch\/encounter/);
  assert.doesNotMatch(options.scope,/user\/Patient|write|offline_access|online_access|\*/);
  sandbox.authorize("sample");
  assert.doesNotMatch(options.scope,/user\//);
  assert.match(options.iss,/^https:\/\/launch\.smarthealthit\.org\/v\/r4\/sim\/.+\/fhir$/);
});

require("node:test")("GitHub Pages waits for a workspace before authorization and leaves callbacks alone", () => {
  const redirects=[];
  const location={protocol:"https:",pathname:"/smart-app-alt/",search:"",replace:url=>redirects.push(url)};
  function open(search) {
    const page={billingAreas,document:app.document,location:{...location,search},URLSearchParams,console,SMART_CONFIG:{clientId:""}};
    page.setInterval=()=>1;page.window=page;
    vm.runInNewContext(html.split("<script>").pop().split("</script>")[0],page);
  }
  open("");
  open("?training=1");
  open("?error=access_denied&state=demo");
  open("?iss=https%3A%2F%2Fexample.org&launch=demo");
  assert.deepEqual(redirects,["./launch.html"]);
  const source=require("node:fs").readFileSync(__dirname+"/launch.html","utf8");
  const calls=[];
  const page={document:app.document,URL,btoa,location:{href:new URL(redirects[0],"https://example.org/smart-app-alt/").href},
    FHIR:{oauth2:{authorize(options){calls.push(options);return Promise.resolve();}}}};
  page.window=page;
  vm.runInNewContext(require("node:fs").readFileSync(__dirname+"/smart-config.js","utf8"),page);
  vm.runInNewContext(source.split("<script>").pop().split("</script>")[0],page);
  assert.equal(calls.length,0);
  get("workspace").value="";
  get("authorize").listeners.click();
  assert.equal(calls.length,0);
  page.sessionStorage={setItem(key,value){assert.equal(value,key==="perioppulse.workDate"?get("work-date").value:"rn")}};
  get("workspace").value="rn";
  get("authorize").listeners.click();
  assert.equal(calls.length,1);
  assert.equal(calls[0].redirectUri,"https://example.org/smart-app-alt/index.html");
});

require("node:test")("SMART sandbox keeps the training workspace separate", () => {
  assert.equal((html.match(/href="\.\/\?training=1" target="_blank" rel="noopener noreferrer"/g)||[]).length,2);
  app.activeDemoRole="provider";
  app.clientContext={state:{serverUrl:"https://launch.smarthealthit.org/v/r4/sim/example/fhir"}};
  app.showRecord(patient,[],null,false);
  assert.equal(get("chart-training").hidden,false);
  assert.equal(get("dashboard-training").hidden,false);
  app.closeDashboard();
  assert.equal(get("provider-entry").hidden,true);
  app.loadSyntheticExample();
  assert.equal(app.syntheticWorkspace,false);
  app.clientContext.state.serverUrl="https://hospital.example/fhir";
  app.showRecord(patient,[],null,false);
  assert.equal(get("chart-training").hidden,true);
  app.clientContext=null;
});

function sandboxTestContext() {
  const context={billingAreas,document:app.document,location:{search:"?training=1"},URLSearchParams,console,URL,AbortSignal,
    setInterval(){return 1},clearInterval(){},localStorage:{getItem(){return null}}};
  context.window=context;
  vm.runInNewContext(html.split("<script>").pop().split("</script>")[0],context);
  vm.runInNewContext(require("node:fs").readFileSync(__dirname+"/sandbox-training.js","utf8"),context);
  return context;
}

require("node:test")("Sandbox rejects invalid pagination and never fills gaps with local patients",async()=>{
  const context=sandboxTestContext();
  context.fetch=async()=>({ok:true,json:async()=>({resourceType:"Bundle",link:[{relation:"next",url:"https://example.org/Patient"}]})});
  await assert.rejects(context.loadSandboxTrainingPatients(),/pagination/);
  context.fetch=async()=>({ok:true,json:async()=>({resourceType:"Bundle",entry:[]})});
  await assert.rejects(context.loadSandboxTrainingPatients(),/eligible/);
  assert.equal(Object.keys(context.trainingCases).length,0);
});

require("node:test")("SMART-only census deduplicates pages and labels simulation separately",async()=>{
  const context=sandboxTestContext();
  let pages=0;
  context.fetch=async(url,options)=>{
    assert.equal(new URL(url).origin,"https://r4.smarthealthit.org");
    assert.equal(options.credentials,"omit");
    assert.equal(options.headers.Authorization,undefined);
    if(new URL(url).pathname==="/Practitioner")return {ok:true,json:async()=>({resourceType:"Bundle",
      entry:["Alice","Ben","Alice","Carol"].map((given,i)=>({resource:{id:"doc-"+i,resourceType:"Practitioner",
        name:[{prefix:i===3?[]:["Dr."],given:[given],family:"Test"}]}}))})};
    const offset=pages++*199;
    return {ok:true,json:async()=>({resourceType:"Bundle",
      link:[{relation:"next",url:"https://r4.smarthealthit.org/?page="+pages}],
      entry:Array.from({length:200},(_,i)=>({resource:{resourceType:"Patient",id:"fhir-"+(offset+i),
        name:[{text:"Example "+(offset+i)}],birthDate:"1980-01-01"}}))})};
  };
  context.sessionStorage={getItem:key=>key==="perioppulse.workDate"?"2026-12-10":"rn"};
  let reads=0;
  context.loadRecord=async client=>{reads++;context.showRecord(patient,[],null,false)};
  get("view-smart-chart").disabled=false;
  await context.openAuthorizedWorkspace({state:{serverUrl:"https://launch.smarthealthit.org/v/r4/sim/example/fhir"}});
  assert.equal(reads,0);
  assert.equal(pages,2);
  assert.equal(context.demoDoctorIds("provider")[0],"doc-0");
  assert.equal(context.demoDoctorIds("anesthesia")[0],"doc-1");
  const first=context.dashboardCharts[0];
  assert.match(first.events.find(e=>e.label==="Incision").performer,/Dr. Alice Test/);
  assert.match(first.events.find(e=>e.label==="Induction").performer,/Dr. Ben Test/);
  context.localStorage.getItem=key=>key==="sandbox-surgeon-v1"?JSON.stringify({[first.id]:"doc-1"}):null;
  context.syncDoctorAssignments();
  assert.match(context.syntheticCaseEvents(context.trainingCases["sandbox-"+first.id]).find(e=>e.label==="Closing").performer,/Dr. Alice Test/);
  assert.equal(context.readDemoAssignments("anesthesia")[first.id],"doc-1");
  assert.equal(new Set(context.dashboardCharts.map(c=>c.patient.id)).size,372);
  assert.ok(context.dashboardCharts.every(c=>c.patient.id.startsWith("fhir-")));
  assert.equal(get("report-date").value,"2026-12");
  assert.match(get("dashboard-source").textContent,/Simulated/);
  assert.ok(context.dashboardCharts[0].events.some(e=>e.label==="Incision" && Number.isFinite(e.time)));
  assert.equal(context.activeDemoRole,"rn");
  assert.equal(context.activeNurseDemoId,"rn-charge");
  assert.equal(context.dashboardMode,"rn");
  assert.equal(context.activeWorkDate,"2026-12-10");
  context.renderDashboard();
  assert.equal(get("dashboard-rows").children.length,12);
  await context.loadDailyReport();
  assert.equal(get("daily-anes-rows").children.length,12);
  assert.equal(get("billing-auto-rows").children.length,12);
  assert.equal(context.operationRows.length,372);
  assert.equal(context.dashboardCharts.filter(chart=>chart.operationDate.startsWith("2026-12")).length,372);
  assert.equal(get("dashboard-modal").hidden,false);
  assert.equal(get("reports-tab").hidden,false);
  assert.equal(get("view-smart-chart").hidden,false);
  await get("view-smart-chart").onclick();
  assert.equal(reads,1);
  assert.equal(context.syntheticWorkspace,false);
  assert.equal(context.dashboardCharts.length,0);
  assert.equal(get("view-smart-chart").hidden,true);
  assert.equal(get("reports-tab").hidden,false);
  context.SMART_CONFIG={canReadCensus:()=>false};
  await context.loadDailyReport();
  assert.equal(context.operationRows.length,0);
  assert.equal(get("return-simulation").hidden,false);
  await get("return-simulation").onclick();
  assert.equal(context.operationRows.length,372);
  assert.equal(get("return-simulation").hidden,true);
  assert.equal(get("daily-anes-rows").children.length,12);
  get("report-day").value="2027-01-01";
  get("report-date").value="2027-01";
  await context.loadDailyReport();
  assert.equal(get("use-report-date").hidden,false);
  await get("use-report-date").onclick();
  assert.equal(get("daily-anes-rows").children.length,12);
  assert.equal(get("report-date").value,"2026-12");
  await context.openAuthorizedWorkspace({state:{serverUrl:"https://hospital.example/fhir"}});
  assert.equal(reads,2);
});

require("node:test")("SMART discovery limits census and online access", async () => {
  const context={window:{location:{}}, URL, AbortSignal, fetch:async (url, opts)=>{
    assert.equal(url.href,"https://example.org/fhir/.well-known/smart-configuration");
    assert.equal(opts.credentials,"omit");
    return {ok:true,json:async()=>({capabilities:["permission-v2","permission-online"]})};
  }};
  vm.runInNewContext(require("node:fs").readFileSync(__dirname+"/smart-config.js","utf8"),context);
  const config=context.window.SMART_CONFIG;
  const launch=()=>config.ehrScopes("https://example.org/fhir/");
  assert.doesNotMatch(await launch(), /user\/Patient|offline_access|write|\*/);
  config.enableCensus=true;
  const scope=await launch();
  assert.match(scope,/online_access/);
  assert.match(scope,/user\/Patient\.rs/);
  assert.ok(config.canReadCensus({state:{scope}}));
  assert.ok(!config.canReadCensus({state:{scope,tokenResponse:{scope:"patient/Patient.rs"}}}));
  context.fetch=async()=>{throw Error("No discovery")};
  assert.match(await launch(),/patient\/Patient\.read/);
  assert.doesNotMatch(await launch(),/online_access/);
});

require("node:test")("Authorized searches keep patient context and distinguish unavailable from empty", async () => {
  const results = {};
  const record = id => ({resource:{resourceType:"Observation",id,subject:{reference:"Patient/"+id}}});
  const client={request:async query=>{
    assert.match(query,/subject=Patient%2FA|patient=A/);
    return [{resourceType:"Bundle",entry:[record("A"),record("B")]},{resourceType:"Bundle",entry:[record("A")]}];
  }};
  assert.equal((await app.search(client,"Observation","A",results)).length,1);
  assert.equal(results.Observation,"1");
  client.request=async()=>({resourceType:"Bundle"});
  await app.search(client,"Procedure","A",results);
  assert.equal(results.Procedure,"0");
  client.request=async()=>{throw Error("Denied")};
  await app.search(client,"Encounter","A",results);
  assert.equal(results.Encounter,"unavailable");
});

require("node:test")("History remains visible without matching surgical milestones and clears in simulation",()=>{
  const context=sandboxTestContext();
  context.activeDemoRole="provider";
  const record={resourceType:"Observation",code:{text:"Sample value"},valueQuantity:{value:0,unit:"mg"},effectiveDateTime:"2026-12-01T10:00:00Z"};
  context.showRecord(patient,[context.eventFromResource("Observation",record)],null,false,[{resourceType:"Encounter"}]);
  const body=get("source-history");
  assert.equal(body.children.length,2);
  assert.equal(body.children[0].children[3].textContent,"0 mg");
  get("source-type").value="Encounter";
  context.renderSourceHistory();
  assert.equal(body.children.length,1);
  context.showRecord(patient,[],null,true);
  assert.equal(get("smart-source").hidden,true);
  assert.equal(body.children.length,0);
});
require("node:test")("Report categories and hourly plot use the selected view and counts",()=>{
  app.selectReport(1);
  assert.equal(get("report-view-1").hidden,false);
  assert.equal(get("report-view-0").hidden,true);
  app.drawFlow({0:{arrivals:2,departures:1},1:{arrivals:0,departures:0}});
  assert.equal(get("flow-plot").children[0].children[0].style.height,"88%");
  assert.equal(get("flow-plot").children[0].children[1].style.height,"44%");
});

require("node:test")("Anesthesia opens its own report and exports the selected month",()=>{
  const context=sandboxTestContext();
  context.activeDemoRole="anesthesia";
  context.loadDailyReport=()=>{};
  context.selectAppTab("reports");
  assert.equal(get("report-view-5").hidden,false);
  assert.equal(get("report-view-0").hidden,true);
  context.chartOperationDate=c=>c.date;
  context.reportSourceCharts=["2026-12-01","2027-01-01"].map(date=>({date,patient,events:[]}));
  get("report-date").value="2026-12";
  get("report-day").value="2026-12-02";
  context.renderDailyStageReports();
  assert.equal(get("export-anes-daily").disabled,true);
  assert.equal(get("export-anes-month").disabled,false);
  context.downloadCsv=(rows,file)=>{
    assert.equal(file,"monthly-anesthesia-2026-12.csv");
    assert.equal(rows[1][0],"2026-12-01");
    assert.equal(rows.length,28);
    assert.match(rows[3][1],/Anesthesia Start/);
    assert.match(rows[3][2],/Anesthesia End/);
  };
  get("export-anes-month").onclick();
});

require("node:test")("PACU counts follow local event dates across month and year boundaries",()=>{
  const ctx=sandboxTestContext();
  ctx.operationRows=[{arrivalTime:+new Date(2026,11,31,23,50),departureTime:+new Date(2027,0,1,0,5)}];
  for(const key of ["2026","2026-12","2026-12-31"]){
    assert.equal(ctx.flowCounts(key).hours[23].arrivals,1);
    assert.equal(ctx.flowCounts(key).departures,0);
  }
  assert.equal(ctx.flowCounts("2027").hours[0].departures,1);
  get("flow-period").value="yearly";get("flow-year").value="2027";
  ctx.renderIntervals();
  ctx.downloadCsv=(rows,name)=>{assert.equal(rows.length,25);assert.equal(rows[1][3],1);assert.equal(name,"pacu-flow-yearly-2027.csv")};
  get("export-flow").onclick();
});
require("node:test")("Turnovers stay in the same room and day and flag only gaps above the target",()=>{
  const ctx=sandboxTestContext();
  ctx.chartOperationDate=c=>c.date;
  const make=(room,start,end,day=2)=>({patient,date:"2026-12-0"+day,encounters:[{location:[{location:{display:room}}]}],
    events:[event("In Room/Procedure Room",+new Date(2026,11,day,8,start)),event("Patient OUT of Room",+new Date(2026,11,day,8,end))]});
  ctx.reportSourceCharts=[make("OR 1",0,30),make("OR 2",40,45),make("OR 1",60,90),make("OR 1",121,140),make("OR 1",0,20,3)];
  get("turn-period").value="monthly";get("report-date").value="2026-12";get("turn-target").value="30";
  ctx.renderIntervals();
  assert.match(get("turn-summary").textContent,/1 of 2/);
  get("turn-target").value="31";ctx.renderIntervals();
  assert.match(get("turn-summary").textContent,/0 of 2/);
  ctx.reportSourceCharts[2].events.pop();
  assert.equal(ctx.turnoverPairs(ctx.reportSourceCharts).length,1);
});
require("node:test")("All billing areas have independent checks and aligned CSV headers",()=>{
  let n=0;
  const audit=billingAreas.check(label=>label==="Induction"?NaN:++n,String);
  assert.equal(audit.statuses.join("|"),"Checks passed|Checks passed|Needs review|Checks passed|Checks passed");
  assert.equal(audit.values.length,billingAreas.headers.length);
  const ctx=sandboxTestContext();
  const result=ctx.executiveBillingRow({patient,events:[],encounters:[]});
  assert.equal(result.values.length,ctx.billingAutoHeaders.length);
  assert.equal(result.ready,false);
});

require("node:test")("SMART sandbox preserves all workspace choices through the callback",async()=>{
  for(const role of ["provider","anesthesia","rn"]){
    const ctx=sandboxTestContext();
    ctx.sessionStorage={getItem:key=>key==="perioppulse.sandboxRole"?role:null};
    ctx.loadSandboxTrainingPatients=async()=>{};
    ctx.loadSyntheticExample=()=>{ctx.activeDemoRole=get("demo-role").value};
    ctx.loadRecord=async()=>assert.equal(ctx.activeDemoRole,role);
    get("view-smart-chart").disabled=false;
    await ctx.openAuthorizedWorkspace({state:{serverUrl:"https://launch.smarthealthit.org/v/r4/fhir"}});
    assert.equal(ctx.activeDemoRole,role);
    await get("view-smart-chart").onclick();
    assert.equal(ctx.activeDemoRole,role);
  }
});
require("node:test")("EHR launch uses only unambiguous active mapped roles from its configured issuer",async()=>{
  const ctx={window:{location:{}}};
  vm.runInNewContext(require("node:fs").readFileSync(__dirname+"/smart-config.js","utf8"),ctx);
  const config=ctx.window.SMART_CONFIG;
  config.ehrIssuer="https://hospital.example/fhir";
  config.workspaceCodes={"urn:test|A":"anesthesia","urn:test|N":"rn"};
  const role=code=>({resourceType:"PractitionerRole",active:true,practitioner:{reference:"Practitioner/1"},code:[{coding:[{system:"urn:test",code}]}]});
  const client={state:{serverUrl:config.ehrIssuer},user:{read:async()=>role("A")}};
  assert.equal(await config.clinicianWorkspace(client),"anesthesia");
  client.user.read=async()=>({resourceType:"Practitioner",id:"1"});
  client.request=async()=>[role("N"),{...role("A"),active:false}];
  assert.equal(await config.clinicianWorkspace(client),"rn");
  client.request=async()=>[role("N"),role("A")];
  assert.equal(await config.clinicianWorkspace(client),null);
  client.request=async()=>[role("unknown")];
  assert.equal(await config.clinicianWorkspace(client),null);
  client.state.serverUrl="https://other.example/fhir";
  assert.equal(await config.clinicianWorkspace(client),null);
});
