window.SMART_CONFIG = {
  clientId: "",
  ehrIssuer: "",
  // Map approved PractitionerRole code or specialty system|code pairs to workspace names.
  workspaceCodes: {},
  matchesIssuer(issuer) {
    return !!this.ehrIssuer && typeof issuer==="string" &&
      issuer.replace(/\/$/,"")===this.ehrIssuer.replace(/\/$/,"");
  },
  async clinicianWorkspace(client) {
    if (!this.matchesIssuer(client.state.serverUrl)) return null;
    const user = await client.user.read();
    if (!user || user.active===false) return null;
    let roles=[];
    if (user.resourceType==="PractitionerRole") roles=[user];
    else if (user.resourceType==="Practitioner" && user.id) {
      const ref="Practitioner/"+user.id;
      const result=await client.request("PractitionerRole?active=true&practitioner="+encodeURIComponent(ref),{pageLimit:Infinity,flat:true});
      roles=result.filter(role=>role.practitioner && [ref,this.ehrIssuer.replace(/\/$/,"")+"/"+ref].includes(role.practitioner.reference));
    }
    const matches=new Set();
    for(const role of roles){
      if(role.resourceType!=="PractitionerRole" || role.active!==true)continue;
      const period=role.period||{};
      if(period.start && !(Date.parse(period.start)<=Date.now()))continue;
      if(period.end && !(Date.parse(period.end)>=Date.now()))continue;
      for(const field of [...(role.code||[]),...(role.specialty||[])]){
        for(const coding of field.coding||[]){
          const value=this.workspaceCodes[coding.system+"|"+coding.code];
          if(["provider","anesthesia","rn"].includes(value))matches.add(value);
        }
      }
    }
    return matches.size===1 ? [...matches][0] : null;
  },
  redirectUri: window.location.origin + window.location.pathname,
  completeInTarget: true,
  enableCensus: false,
  requestOnlineAccess: true,

  // === PRESENTATION 2A | ACTUAL SMART SCOPES ================================
  // launch/patient = patient context; openid and fhirUser = clinician identity.
  // launch/encounter = encounter context when supported.
  // .rs = read and search (SMART v2); .read = legacy permission syntax.
  // Patient-scoped access covers Patient, Procedure, Observation and Encounter.
  // User-level Practitioner and PractitionerRole access supports identity.
  // No write permission is requested. Optional EHR census requires separate approval.
  scopes(metadata, standalone, clinician) {
    const capabilities = metadata.capabilities || [];
    const supported = metadata.scopes_supported || [];
    const suffix = capabilities.includes("permission-v2") ? ".rs" : ".read";
    const scopes = [standalone ? "launch/patient" : "launch", "openid", "fhirUser"];
    if (standalone && capabilities.includes("context-standalone-encounter")) scopes.push("launch/encounter");
    const charts = ["Patient", "Procedure", "Observation", "Encounter"];
    charts.forEach(type => scopes.push("patient/" + type + suffix));
    if (clinician) {
      scopes.push("user/Practitioner" + suffix, "user/PractitionerRole" + suffix);
      if (!standalone && this.enableCensus) charts.forEach(type => scopes.push("user/" + type + suffix));
      if (!standalone && this.requestOnlineAccess &&
          (capabilities.includes("permission-online") || supported.includes("online_access"))) scopes.push("online_access");
    }
    return scopes.join(" ");
  },

  // === PRESENTATION 2B | PUBLIC SANDBOX SCOPE SETTINGS ======================
  // Uses SMART v2 permissions and standalone patient/encounter context.
  sandboxScopes(clinician) {
    return this.scopes({capabilities:["permission-v2", "context-standalone-encounter"]}, true, clinician);
  },

  async ehrScopes(issuer) {
    const url = new URL(issuer);
    if (url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost","127.0.0.1"].includes(url.hostname))) {
      throw new Error("SMART requires a secure FHIR server address.");
    }
    url.pathname = url.pathname.replace(/\/$/, "") + "/.well-known/smart-configuration";
    url.search = url.hash = "";
    let metadata = {};
    try {
      const response = await fetch(url, {credentials:"omit", referrerPolicy:"no-referrer", signal:AbortSignal.timeout(5000)});
      if (response.ok) metadata = await response.json() || {};
    } catch (_) {
      // Older servers may only support discovery via CapabilityStatement.
    }
    return this.scopes(metadata, false, true);
  },

  // === PRESENTATION 2C | CHECK GRANTED SCOPES ===============================
  // Only permit the optional EHR census when enabled and the expected scopes
  // are present. This is separate from the public simulated roster.
  canReadCensus(client) {
    if (!this.enableCensus || !client || !client.state) return false;
    const state = client.state;
    const granted = (state.tokenResponse || {}).scope ?? state.scope ?? "";
    const scopes = granted.split(/\s+/);
    return ["Patient","Procedure","Observation","Encounter"].every(type =>
      scopes.includes("user/" + type + ".rs") || scopes.includes("user/" + type + ".read"));
  }
};
