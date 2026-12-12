window.SMART_CONFIG = {
  clientId: "",
  redirectUri: window.location.origin + window.location.pathname,
  scope: [
    "launch",
    "launch/patient",
    "openid",
    "fhirUser",
    "patient/Patient.read",
    "patient/Procedure.read",
    "patient/Observation.read",
    "patient/Encounter.read",
    "user/Patient.read",
    "user/Procedure.read",
    "user/Observation.read",
    "user/Encounter.read",
    "user/Practitioner.read",
    "user/PractitionerRole.read"
  ].join(" "),
  completeInTarget: true
};
