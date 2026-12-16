window.SMART_CONFIG = {
  clientId: "",
  redirectUri: window.location.origin + window.location.pathname,
  completeInTarget: true,
  enableCensus: false,
  requestOnlineAccess: true,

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

  canReadCensus(client) {
    if (!this.enableCensus || !client || !client.state) return false;
    const state = client.state;
    const granted = (state.tokenResponse || {}).scope ?? state.scope ?? "";
    const scopes = granted.split(/\s+/);
    return ["Patient","Procedure","Observation","Encounter"].every(type =>
      scopes.includes("user/" + type + ".rs") || scopes.includes("user/" + type + ".read"));
  }
};
