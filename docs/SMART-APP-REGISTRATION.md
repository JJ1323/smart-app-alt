# SMART App Registration Requirements

Configure PeriopPulse as a clinician-facing SMART on FHIR R4 application.

## Requested scopes

For EHR launch, register these read-only SMART 2 scopes. The EHR supplies the current patient and any encounter context through `launch`.

~~~text
launch openid fhirUser
patient/Patient.rs patient/Procedure.rs patient/Observation.rs patient/Encounter.rs
user/Practitioner.rs user/PractitionerRole.rs
~~~

- For an approved unit census, set `enableCensus` to true in smart-config.js and also register `user/Patient.rs user/Procedure.rs user/Observation.rs user/Encounter.rs`. A reduced grant keeps the dashboard and reports on the active patient.
- Servers without advertised permission-v2 support use the legacy .read suffix. Register the matching version.
- EHR launches request online_access when advertised for session refresh. Set requestOnlineAccess to false to disable it. No offline access, wildcards or writes are requested.
- The standalone SMART Health IT sandbox uses launch/patient and launch/encounter in place of launch. Patient-only launches omit both practitioner scopes. The sample census uses public sandbox data independently of the chart grant.

See [data storage and retention](../README.md#where-data-is-stored) and [SMART scope definitions](https://hl7.org/fhir/smart-app-launch/scopes-and-launch-context.html).

## Registration checklist

1. Register the app with the EHR's SMART authorization server.
2. Select the SMART on FHIR R4 launch type supported by the EHR.
3. Add the scopes for your selected workflow, subject to the EHR's supported SMART capabilities and local approval.
4. Set the redirect URL to the deployed app URL registered with the EHR.
5. Use the client ID issued by the EHR.
6. Put the public client ID in `smart-config.js`. The file supplies the matching redirect URI and requested scopes to the app's SMART authorization flow.
7. Confirm the EHR grants the user-level scopes needed for population-wide dashboards. If it grants only patient-level scopes, the app's live view may be limited to the active chart.

The app is a static public client. Do not place a client secret in `smart-config.js` or any browser-delivered file. The EHR's registered launch URL and redirect URL must match the deployed Pages URL exactly, including its repository path and trailing slash.

## Important access limitation

Requesting a scope does not guarantee that an EHR will grant or implement it. Actual access depends on the EHR's SMART capability statement, app registration approval, and the signed-in user's permissions. The app must continue to handle denied or unavailable user-level access gracefully and must not imply that an incomplete cross-chart result represents the full patient population.

## Hospital single sign-on

Use a separate hospital deployment. Set clientId, the registered redirect URI and ehrIssuer (the exact FHIR base URL) in smart-config.js. Launch from a patient chart in the existing EHR session using iss and launch. The EHR controls authentication, consent and additional prompts. No second PeriopPulse password is needed.

Configure workspaceCodes with the hospital's approved PractitionerRole code or specialty system|code keys and values provider (Surgeon), anesthesia or rn (Nurse). The app reads the SMART user. For a Practitioner it searches active PractitionerRole records scoped to that practitioner. Missing, expired, inactive, or ambiguous mappings cannot open a workspace. Test each mapping in the hospital test environment before enabling use.

Workspace selection controls presentation only. The FHIR server enforces access. The public sandbox role picker is independent of EHR authentication. Never configure credentials or API secrets in browser code.
