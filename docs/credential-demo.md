# PeriopPulse — HL7 SMART on FHIR recording guide

Target: **8 minutes 55 seconds**, leaving approximately one minute for loading and transitions. Rehearse once with a stopwatch; speak naturally and use your own words. This is a recording walkthrough, not a slide-only presentation.

- [Live application](https://jj1323.github.io/smart-app-alt/launch.html)
- [Repository](https://github.com/jj1323/smart-app-alt)
- [README and launch instructions](../README.md)

## Prepare OBS before recording

Open the application in a fresh browser tab. Pre-open the source links below in a separate browser window so you can switch between application and code without searching. Use window capture, zoom GitHub code until it is legible and hide the browser address bar, other tabs, developer tools, browser storage and notifications. Never display a real password, authorization code, access token, or patient information from a real hospital. Use only sandbox records. 

## 0:00–0:45 | Requirement 1: Purpose and audience

**Show:** PeriopPulse launch page.

**Say:** “My name is Jennifer Johnston, and I developed PeriopPulse, a SMART on FHIR perioperative documentation review application. It is designed for surgeons, anesthesia clinicians, nurses, charge nurses and patient services coordinators. In a surgical workflow, an event may occur but its timestamp can be missing, inaccurate or recorded out of order. These discrepancies can reduce the accuracy of billing reconciliation and operating room logistics, including room utilization, turnover and patient-flow measurements.

The starter application displayed a patient record. I expanded it into a role-based daily census, event-time validation, patient-flow graphics, OR efficiency reports and an overnight billing report. The goal is to identify documentation problems that affect billing accuracy and OR logistics.”

## 0:45–1:55 | Live SMART authorization

**Show:** Choose Surgeon or Anesthesia and December 5, 2026 → Continue to SMART sign-in → choose a demo practitioner and select Login → Approve. If the sandbox separately prompts for patient context, follow that sandbox step only. On return, select the simulated staff member and open the dashboard. Patients are assigned automatically. Do not show the address bar.

**Say:** “PeriopPulse begins with a standalone launch. My selected workspace and work date control the simulated operational view, not the permissions granted by the server. When I continue, the SMART authorization server handles sign-in and approval. I sign in as a provider rather than choosing an individual patient to manage. The sandbox supplies patient context for the authorized SMART chart; that is separate from the simulated provider's assigned patient list. After approval, the app returns to its callback page. The app requires an active authorized session and reads the patient identified by the authorization context before opening the workspace. Denied or expired authorization does not open the dashboard.”

## 1:55–4:25 | Requirement 3: Show the actual SMART code

Open each highlighted region in sequence; these are real source lines, not a recreated example.

| Screen | What to point to |
| --- | --- |
| [launch.html — lines 67–89](https://github.com/jj1323/smart-app-alt/blob/main/launch.html#L67-L89) | Standalone launch, issuer, public client ID, scopes, redirect URI and FHIR.oauth2.authorize() |
| [smart-config.js — lines 40–61](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L40-L61) | Actual requested scope builder and sandbox preset |
| [index.html — lines 253–256](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L253-L256) | Callback parameters and optional EHR launch detection |
| [index.html — lines 355–359](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L355-L359) | FHIR.oauth2.ready() |
| [index.html — lines 261–286](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L261-L286) | Token presence, expiration, local session clearing, authorization gate |
| [index.html — lines 440–450](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L440-L450) | Authorized SMART patient read before simulated workspace |

**Say:** “This is launch.html. The launch type is standalone, so the application supplies the server address rather than relying on an EHR launch parameter. The issuer, or iss, is the SMART Health IT R4 sandbox FHIR base URL. I use the fhirclient JavaScript SMART SDK, version 3.0.1. Its authorization function discovers the server's SMART configuration, including the authorization and token endpoints.

The public client ID, perioppulse-sandbox, identifies the application. It is not a password or a secret, and it is not an access token. The requested scopes are built in smart-config.js. Launch/patient requests patient context; launch/encounter requests visit context if available. Openid and fhirUser request user identity and the corresponding FHIR user record.

The patient-scoped read and search permissions cover Patient for demographics, Procedure for procedures, Observation for recorded results and events, and Encounter for visits and locations. User-level Practitioner and PractitionerRole permissions support clinician identity and roles. These are read and search requests, not write access. The server determines the actual grants, which can be narrower than requested.

The redirect URI is https://jj1323.github.io/smart-app-alt/index.html. It is resolved from the launch page, and it must match the callback the authorization server expects. FHIR.oauth2.authorize starts the flow. The browser goes to the authorization server, the user approves, and the browser returns with a short-lived authorization code and state.

Here in index.html, FHIR.oauth2.ready handles the return. The SDK checks the authorization state and exchanges the code for an access token as needed, using PKCE when supported. It returns an authorized FHIR client. My code checks token presence and expiration and verifies the patient context by reading the selected patient before opening the workspace. The SDK attaches the token to authorized FHIR requests. The access token itself is never shown.”

**If asked:** The optional configured EHR path is not the demo launch. [smart-config.js, lines 63–78](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L63-L78) retrieves configuration metadata for that path, and [lines 80–88](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L80-L88) check grants for optional EHR census access. The standalone SDK handles discovery itself.

## 4:25–5:40 | Requirement 2: FHIR retrieval and use

**Show live:** Dashboard → View SMART chart. Point to the patient supplied by the SMART authorization context, returned resource counts and SMART chart history. Show a real returned Procedure or Observation if available; explain when no matching events are returned.

**Show code:** [FHIR resources retrieved — index.html 535–565](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L535-L565), [patient-specific search — 568–599](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L568-L599), [clinician identity and time mapping — 601–615](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L601-L615).

**Say:** “This is the authorized SMART patient's chart, separate from the operational simulation. The loadRecord function uses client.patient.id and reads Patient, Procedure, Observation and Encounter. ReadProvider uses client.user.read to retrieve the available clinician identity. The search function uses the patient reference, checks that returned records belong to that patient, follows pages and removes duplicates. Procedure performed times and Observation effective times are mapped into timeline entries; Encounter supplies visit and location information when present. The returned counts are shown before role filtering. The sandbox may have a patient's health history without surgical timestamps, and the application must not invent those missing times.”

## 5:40–7:30 | Requirements 1 and 4: Demonstrate documentation review and reports

**Show live:** Return to the simulated workspace using Reports → Show simulated reports, or the available return-to-simulation control. Use the PeriopPulse logo to select Nurse, set December 5, 2026 and open Charge nurse status board → All patients. Open one missing-time or out-of-order chart. Show the review explanation and return home. Open Reports → PACU → PACU case details, filter Needs review, then open Daily Reports & Billing and point to the daily billing export. If time permits, briefly show the surgeon or anesthesia workspace and OR efficiency comparison.

**Say:** “This is the simulated daily census. Patient and practitioner demographics come from public synthetic FHIR samples. The operational timelines, assigned roles, room assignments and demonstration errors are constructed locally. The simulation illustrates what the application can do, not what the authorized SMART patient's chart contains.

Green means the required checks for this review passed. Yellow identifies a missing or unusable timestamp or a timing warning. Red identifies a chronology conflict. Here I can see which time needs review rather than just a general warning. Missing documentation does not prove clinical care did not occur.

The PACU case-detail report displays one row per case, with recovery milestones, chart completion and transportation. It highlights specific times needing review, including simulated arrival-to-criteria intervals under 30 minutes and criteria-to-departure delays over 30 minutes. These thresholds are review prompts, not clinical standards. Invalid intervals are not treated as zero.

The billing report includes accessible cases even when documentation is incomplete, with departments kept separate for the next morning's billing review. This supports reconciliation; it does not approve claims or calculate reimbursement.”

**Optional code if time permits:** [chronology check — index.html 897–922](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L897-L922), [missing documentation — 1132–1142](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L1132-L1142), [PACU case review — 2017–2050](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L2017-L2050).

## 7:30–8:35 | Requirement 5: Responsible development

**Show:** [separate simulated census — index.html 681–701](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L681-L701); [public patient request — sandbox-training.js 1–12](https://github.com/jj1323/smart-app-alt/blob/main/sandbox-training.js#L1-L12); [simulated events — sandbox-training.js 57–82](https://github.com/jj1323/smart-app-alt/blob/main/sandbox-training.js#L57-L82). Show End session, without displaying browser storage.

**Say:** “This project uses synthetic data only. The SMART authorization is mandatory, and the separate public roster request does not receive the SMART access token. Simulated staff assignments and event times are not represented as actual authorized FHIR records.

The public client has no embedded client secret. The SDK manages authentication state in browser session storage; I do not print tokens or commit passwords, secrets or tokens to GitHub. End session clears local session storage, but does not guarantee remote token revocation. The app has no database of its own. Training changes stay in memory, and report downloads are local files. The app requests read-only access and makes no FHIR writes.

It is a prototype, not production clinical software. It has not been validated in a hospital. Real surgical codes, workflow requirements, data quality and access policies may differ. Alerts must be verified in the source EHR, and the application does not submit bills or make clinical decisions.”

## 8:35–8:55 | Conclusion

**Show:** PeriopPulse home/launch page or the README.

**Say:** “PeriopPulse demonstrates how SMART on FHIR can bring authorized clinical information and documentation review into a more useful perioperative workflow. By identifying missing and inconsistent event times, the application supports billing documentation accuracy and reliable perioperative logistics reporting. My next step would be validating the timing rules and workflow with clinical stakeholders before any real-world implementation. Thank you.”

Requirement 6: Not applicable. The application is staff-facing; it has no patient-facing record-sharing feature.

## Submission checklist

- [ ] Run the README launch steps end to end using the deployed app.
- [ ] Demonstrate SMART approval, callback, active authorized session and returned FHIR information; do not rely only on simulated reports.
- [ ] Show all seven SMART code components, not just the screen.
- [ ] Verify the recorded code is readable and no tokens, passwords or real patient data are visible.
- [ ] Watch the uploaded YouTube recording while signed out and verify that the runtime is less than 10 minutes.
- [ ] Submit the deployed app, accessible repository, README and accessible YouTube link.
