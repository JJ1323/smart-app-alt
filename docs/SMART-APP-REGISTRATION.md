# SMART App Registration Requirements

Configure the OR/PACU Dashboard as a clinician-facing SMART on FHIR R4 application.

## Requested scopes

Use the following scopes in the EHR app registration:

```text
launch
launch/patient
openid
fhirUser
patient/Patient.read
patient/Procedure.read
patient/Observation.read
patient/Encounter.read
user/Patient.read
user/Procedure.read
user/Observation.read
user/Encounter.read
user/Practitioner.read
user/PractitionerRole.read
```

## Why both patient and user scopes are requested

- **Patient-level scopes** allow the dashboard to read the active patient chart supplied by the SMART launch.
- **`launch`** requests context for an EHR launch; **`launch/patient`** requests patient context.
- **User-level scopes** allow an authorized clinician to search across the patient population and support PACU census views, OR schedules, cross-chart searches, charge-nurse dashboards, and multi-patient operational monitoring.
- **Practitioner** and **PractitionerRole** read scopes support identifying clinicians and their roles for provider-facing views and attribution.

All listed clinical scopes are read-only. The app does not request FHIR write permissions.

## Registration checklist

1. Register the app with the EHR's SMART authorization server.
2. Select the SMART on FHIR R4 launch type supported by the EHR.
3. Add every scope listed above, subject to the EHR's supported SMART capabilities and local approval.
4. Set the redirect URL to the deployed app URL registered with the EHR.
5. Use the client ID issued by the EHR.
6. Put the public client ID in `smart-config.js`. The file supplies the matching redirect URI and requested scopes to the app's SMART authorization flow.
7. Confirm the EHR grants the user-level scopes needed for population-wide dashboards. If it grants only patient-level scopes, the app's live view may be limited to the active chart.

The app is a static public client. Do not place a client secret in `smart-config.js` or any browser-delivered file. The EHR's registered launch URL and redirect URL must match the deployed Pages URL exactly, including its repository path and trailing slash.

## Important access limitation

Requesting a scope does not guarantee that an EHR will grant or implement it. Actual access depends on the EHR's SMART capability statement, app registration approval, and the signed-in user's permissions. The app must continue to handle denied or unavailable user-level access gracefully and must not imply that an incomplete cross-chart result represents the full patient population.
