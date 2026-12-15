const assert = require("node:assert/strict");
const vm = require("node:vm");
const html = require("node:fs").readFileSync(__dirname + "/index.html", "utf8");
const nodes = {};
function element() {
  return { value:"", dataset:{}, style:{}, classList:{toggle(){},add(){},remove(){}},
    addEventListener(){}, setAttribute(){}, children:[],
    append(...items){this.children.push(...items)}, appendChild(item){this.append(item)} };
}
const get = id => nodes[id] ||= element();
const app = {document:{getElementById:get, createElement:element, querySelectorAll:()=>[]},
  location:{search:""}, URLSearchParams, console};
app.window = app;
vm.runInNewContext(html.split("<script>").pop().split("</script>")[0], app);
const event = (label,time) => ({label,time,rawTime:new Date(time).toISOString(),endTime:NaN});
const surgery = [event("Skin incision",40), event("Wound closure",50)];
const anesthesia = [event("Anesthesia MD Ready",10),event("Anesthesia Start",20),event("Induction",30),event("Anesthesia End",60)];
const recovery = [event("Patient OUT of Room",70),event("In PACU",80),event("DC criteria met",3600000),event("PACU End",7200000)];
const events = [...surgery,...anesthesia,...recovery];
const patient = {id:"test"};
const chart = app.summarizeChart(patient,events,[]);
assert.equal(chart.delayAlert,true);
app.dashboardCharts = [chart];
app.dashboardMode = "unit";
get("census-status-filter").value = "all";
for (const role of ["provider","anesthesia"]) {
  const review = app.careReviews[role];
  const own = role === "provider" ? surgery : anesthesia;
  const other = role === "provider" ? anesthesia : surgery;
  const check = list => app.reviewCare(list,review);
  assert.equal(check(events).complete,true);
  assert.equal(check([...own,...other.map(e=>event(e.label,-e.time)),...recovery]).complete,true);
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
  for (const id of ["daily-report-rows","daily-patient-report-rows"]) {
    assert.equal(get(id).children.length,31);
    assert.ok(get(id).children.every(row => !row.className));
  }
  assert.equal(app.dailyReportRows[0].status,"Out of order");
  assert.equal(get("download-daily-report").disabled,false);
  assert.equal(get("export-billing").disabled,false);
});
