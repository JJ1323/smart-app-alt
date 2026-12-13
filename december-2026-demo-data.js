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