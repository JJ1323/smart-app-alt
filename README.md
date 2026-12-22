# PeriopPulse

**Perioperative chart compliance, patient flow, and overnight billing handoff**

PeriopPulse is a browser-based SMART on FHIR R4 prototype that helps clinical staff review the documentation of a surgical patient's journey, from pre-op through anesthesia, the operating room (OR), post-anesthesia care unit (PACU), and Phase II recovery.

- **[Launch the SMART application](https://jj1323.github.io/smart-app-alt/launch.html)** — use this link to demonstrate SMART authorization and protected FHIR reads.
- **[GitHub source repository](https://github.com/JJ1323/smart-app-alt)** — source code, configuration, documentation and tests.

> **Educational prototype:** Use synthetic SMART Health IT sandbox records only. The public site is not a production EHR, does not write to an EHR, and must not be used for real patient information or clinical decisions.

## Start here: reviewer walkthrough

### A. Launch and demonstrate SMART on FHIR

1. Open the [SMART launch page](https://jj1323.github.io/smart-app-alt/launch.html) in a browser with JavaScript and session storage enabled.
2. Under **Choose your workspace**, select **Nurse**. Set **Work date** to **December 5, 2026**. This is a date within the simulation's December 2026 dataset; dates outside that month may show an empty census.
3. Click **Continue to SMART sign-in →**. In the SMART Health IT R4 sandbox, use the preset demo clinician, complete **Login**, select an available sample patient if prompted, and choose **Approve** to allow the requested read-only access. No hospital account or real password is required. The sandbox controls the exact sign-in prompts and available patients.
4. The browser returns to PeriopPulse and opens a clearly labeled simulated workspace. Review the selected work date and census. Click **Charge nurse status board**, then set **Show** to **Needs attention**. December 5 is designed to demonstrate the PACU discharge-delay rule.
5. Open **Reports → Daily Reports & Billing**. Confirm the date at **Overnight billing handoff**. Click **Export daily billing Excel** to download a daily patient list, including charts needing review.
6. Return to **Dashboard**, then click **View SMART chart**. This is the critical authorization demonstration: the app reads the patient selected at SMART sign-in using the authorized FHIR client. Confirm that the patient identity and **Records returned before role filtering** are displayed. Under **SMART chart history**, use the **Show** filter to inspect Procedure, Observation or Encounter records. A sandbox chart may contain no recognizable perioperative milestones; that is an honest result, not a failed demonstration.

**Expected evidence:** the sandbox authorization completes, a protected patient chart is displayed, and the reviewer can inspect returned resources or a clear empty/unavailable result. The simulation's generated surgical events and reports are separate from those protected records.

To restart, choose **End session** and complete SMART sign-in again. Opening the application directly also routes to SMART sign-in. Authorization is required before the app loads its simulated roster, patient charts, dashboards or reports.

### B. Review the operational workflow after authorization

After completing section A, use the PeriopPulse logo to return to the authorized simulated workspace selector. Choose a surgeon, anesthesiologist or nurse, select a staff member and a date in December 2026, then continue to the dashboard. No manual assignment of patients to staff is required. End the session when finished.

| Try this | What to look for |
| --- | --- |
| Nurse → December 1, 2026 → Needs attention | A simulated missing patient-out-of-room timestamp. |
| Nurse → December 5, 2026 → Needs attention | A simulated delay from discharge criteria met to PACU end of more than 30 minutes. |
| Reports → Pre-Op or PACU | Hour-by-hour tables and color-coded patient flow graphs. |
| Reports → OR Efficiency | Expected versus actual OR duration, variance, and room turnover intervals. |
| Reports → Daily Reports & Billing | Department reports and a consolidated daily Excel export with one patient per row. |

The public roster may change or be interrupted; each date contains up to 12 simulated cases, with up to 372 distinct patient records in December 2026. If the roster has no cases for the selected date, choose an earlier December date or retry the sandbox. These workflow steps require the active SMART session established in section A.

## 1. Working app and clear purpose

### The problem

Missing or conflicting perioperative timestamps make chart review, patient-flow analysis, and next-morning billing handoffs harder. PeriopPulse brings recorded times and documentation checks into a single workspace so staff do not need to retype the same information into worksheets.

### Intended users

| User | How PeriopPulse supports the workflow |
| --- | --- |
| Surgeon | Review seven intra-op milestones for assigned patients and identify missing or out-of-order documentation. |
| Anesthesia provider | Review eleven anesthesia and procedure milestones in clinical sequence. |
| Registered nurse (RN) | View the daily unit census, review recovery times and identify charts requiring attention. |
| Charge nurse | Monitor the selected day's accessible census and compliance alerts across the area. |
| Patient services coordinator | Download the daily patient-level Excel handoff and department CSVs for morning billing. |
| Perioperative manager | Review patient flow, room turnover, expected versus actual OR time and documented case durations. |

### What I built

Beyond the starter SMART patient view, I added a daily census, role-specific chart reviews, automatic simulated staff assignments, timing alerts and operational reporting. Select a staff role and work date; use **Find patient**, **Show**, and **Open chart** to review cases. The PeriopPulse logo returns to workspace selection.

### Reports

| Tab | Purpose and outputs |
| --- | --- |
| Overview | Daily case, recovery, turnover and documentation summary. |
| Pre-Op | Hourly facility and pre-op arrivals, preparation milestones and OR arrivals; charted preparation and ready-to-OR durations; graph, table and patient-level CSVs. |
| OR Efficiency | Surgeon case utilization, expected versus actual OR time, variance, same-room turnover and individual case detail; daily, monthly or yearly filter and separate CSV exports. |
| Anesthesia | Daily and monthly milestone reports, including hourly anesthesia start/end totals in the monthly export. |
| PACU | Hourly arrival/departure graph and table, PACU stay durations, nurse productivity review and individual patient details. |
| Daily Reports & Billing | Separate Pre-Procedure, Anesthesia, Intra-Op, PACU and Phase II reports with CSV exports, followed by consolidated billing reconciliation. The daily Excel handoff includes all accessible cases for the selected operation day, even when documentation is incomplete. |

Hourly graphs use the same counts as the tables. Times use the browser's local time zone and a 24-hour clock.

## 2. FHIR data retrieval and use

The selected patient ID from the authorized SMART context anchors protected searches. The following request examples use placeholders, not real patient identifiers; requests in code are relative to the authorized FHIR base URL.

| FHIR resource | Example request | How the response is used |
| --- | --- | --- |
| Patient | `GET Patient/{patientId}` | Displays patient identity, demographics and available medical record identifier. The SDK calls `client.patient.read()`. |
| Procedure | `GET Procedure?subject=Patient/{patientId}&_count=100` | Retrieves procedure descriptions and performed times or periods for the timeline and case review. |
| Observation | `GET Observation?subject=Patient/{patientId}&_count=100` | Retrieves recorded observations and their effective times, including recognizable perioperative milestones when present. |
| Encounter | `GET Encounter?subject=Patient/{patientId}&_count=100` | Supplies visit dates, room/location and recorded care team context; rooms and staff remain unrecorded when unavailable. |
| Practitioner | `GET Practitioner/{practitionerId}` | When the SMART identity references a Practitioner, `client.user.read()` resolves the clinician for display and assignment matching. Public sandbox Practitioner records also supply fictional training-role names. |
| PractitionerRole | `GET PractitionerRole/{roleId}` or `GET PractitionerRole?active=true&practitioner=Practitioner/{practitionerId}` | Supports clinician identity and role mapping when available. The active role search is used by the optional configured EHR launch, not required for the public simulation. |

FHIR search names and granted access can vary across servers. In [`index.html`](index.html), `loadRecord()` calls `search()` for Procedure, Observation and Encounter. The app tries both `subject=Patient/{id}` and `patient={id}`, follows paginated results, checks the returned subject references, and deduplicates resources by type and ID. The `eventFromResource()` function interprets Procedure performed times and Observation effective times, checks whether periods are incomplete, and creates candidate events for the timeline. Unrecognized records remain inspectable in SMART chart history rather than being invented as surgical milestones.

### Public training data is separate from protected FHIR records

The protected SMART chart displays only records returned for the selected patient. No simulated surgical milestones are inserted. [sandbox-training.js](sandbox-training.js) independently retrieves public sample demographics and doctor names from the SMART Health IT R4 server:

- `GET https://r4.smarthealthit.org/Patient?_count=250&_elements=id,name,gender,birthDate,deceased,active`
- `GET https://r4.smarthealthit.org/Practitioner?_sort=given&_count=100&_elements=id,name,active,qualification`

The public requests do not receive the SMART access token. December 2026 event times, expected OR durations, fictional nurse names and distinct surgeon/anesthesia assignments are generated in memory. Those assignments and specialty labels are simulated, not actual EHR records. The public training census is not evidence of authorization to read an entire hospital population.

## 3. SMART workflow and actual configuration

### Published sandbox settings

| Setting | Value used by PeriopPulse |
| --- | --- |
| Launch type | Standalone SMART on FHIR R4 clinician launch (default). |
| Launch URL | [Launch PeriopPulse](https://jj1323.github.io/smart-app-alt/launch.html) |
| SMART sandbox | SMART Health IT R4 Launcher |
| Public client ID | `perioppulse-sandbox` |
| Redirect URI | `https://jj1323.github.io/smart-app-alt/index.html` |
| Client library | `fhirclient@3.0.1`, loaded from jsDelivr. |
| Default public configuration | Hospital client ID and EHR issuer are blank; `enableCensus` is false. |
| Client type | Browser-based public client; no embedded client secret. |

**For reviewers** — [Launch PeriopPulse](https://jj1323.github.io/smart-app-alt/launch.html), choose a workspace and work date, then select **Continue to SMART sign-in**.

**For developers** — See [the sandbox issuer and authorization request](https://github.com/JJ1323/smart-app-alt/blob/main/launch.html#L77-L87). The app passes `sandboxIss` to the SMART client as the FHIR server address for authorization discovery. The encoded path selects the sandbox scenario.

### Requested scopes

The default clinician sandbox path requests the following scopes through `sandboxScopes(true)` in [`smart-config.js`](smart-config.js):

~~~text
launch/patient openid fhirUser launch/encounter
patient/Patient.rs patient/Procedure.rs patient/Observation.rs patient/Encounter.rs
user/Practitioner.rs user/PractitionerRole.rs
~~~

| Scope or group | Why the app requests it |
| --- | --- |
| `launch/patient` | Requests a patient context for the standalone launch. |
| `launch/encounter` | Requests encounter context when supported. |
| `openid`, `fhirUser` | Request identity and a FHIR reference for the signed-in user. |
| `patient/Patient.rs` | Read and search patient demographics within the authorized patient context. |
| `patient/Procedure.rs` | Read and search procedures. |
| `patient/Observation.rs` | Read and search observations. |
| `patient/Encounter.rs` | Read and search visits. |
| `user/Practitioner.rs`, `user/PractitionerRole.rs` | Read and search clinician identity and role records within the user's granted access. |

The `.rs` suffix requests read and search, not create/update/delete. The authorization server can grant fewer permissions than requested. No write, wildcard or offline access is requested by the default sandbox launch.

### What happens after the reviewer clicks Continue

1. **Discovery and redirect:** `launch.html` passes the public client ID, issuer, requested scopes and callback to `FHIR.oauth2.authorize()`. The SDK discovers SMART authorization/token endpoints from the issuer's SMART configuration and initiates the authorization request.
2. **Authentication and approval:** The sandbox, not PeriopPulse, authenticates the demo user and asks for permission to grant access.
3. **Authorization code and callback:** After approval, the authorization server redirects to `index.html` with a short-lived authorization code and state. The browser SDK manages OAuth state and the code exchange. Its documented default PKCE behavior is to use a supported code-challenge method when available; this app does not override that default or explicitly require PKCE. With PKCE, the SDK sends a challenge at authorization and the associated verifier during the code exchange.
4. **Authorized client:** `initializeSmartLaunch()` calls `FHIR.oauth2.ready()`. The SDK restores the launch state, obtains the access token and provides a client with the patient context. PeriopPulse verifies that an active access token is present and successfully reads the authorized sandbox patient before loading the simulated operational roster. A missing or expired session blocks access to dashboards, charts and reports and requires sign-in again. PeriopPulse uses that client for protected FHIR requests.
5. **Clinical read:** When **View SMART chart** is selected, `loadRecord(client)` reads the authorized patient and related resources. The SDK attaches the token to requests. A refused or failed authorization displays an error.

Library references: [SMART JavaScript client documentation](https://docs.smarthealthit.org/client-js/) · [AuthorizeParams and PKCE settings](https://docs.smarthealthit.org/client-js/typedoc/interfaces/types.fhirclient.AuthorizeParams.html).

The optional hospital integration is an EHR-launched workflow, not the public reviewer configuration. It requires a separately registered public client ID, the approved issuer, redirect URI, and mapped PractitionerRole codes. By default, live access is patient-scoped. User-level census scopes are requested only if an approved deployment enables them, and the server must actually grant them. The EHR launch may request `online_access` when advertised, for session refresh; there is no offline access. See [SMART app registration instructions](docs/SMART-APP-REGISTRATION.md) for that configuration.

## 4. Accurate and understandable information

The app distinguishes what is recorded, what is missing, and what could not be retrieved. It does not interpret an empty result as proof that the patient did not receive care.

### Documentation and timing checks

| Review | Rules demonstrated |
| --- | --- |
| Surgeon | In room → procedure start → incision → closing → procedure end → patient out of room → room cleanup complete. |
| Anesthesia | Anesthesia MD ready → equipment check → anesthesia start → induction → anesthesia ready → procedure start → incision → closing → procedure end → extubation/SGA removal → anesthesia end. |
| RN / charge nurse | Daily census flags missing PACU transition times and conflicting chronology. The core census completeness check uses patient out of room, in PACU, discharge criteria met and PACU end. |
| Recovery and billing | The department and reconciliation reports additionally check chart verification, applicable Phase II milestones and PACU/Phase II anesthesia readiness as recorded. A missing pathway is a review item, not proof of omitted care. |
| PACU timing | Flags a documented nonnegative interval from PACU arrival to discharge criteria met of less than 30 minutes; flags a discharge-criteria-to-PACU-end delay of more than 30 minutes for a delay-reason review. These are prototype review rules, not universal clinical standards. |

### What the user sees

| Display | Meaning |
| --- | --- |
| Green / Compliant | Required times for the selected review are present and ordered. |
| Yellow / Missing or needs attention | Time is missing, unusable or incomplete, or a timing alert needs review. |
| Red / Out of order | Recorded times conflict with the expected sequence. |
| Not Documented / Not recorded / — | No usable value was found. |
| Unavailable / one search failed | The request failed or data may be partial; this differs from a successful empty search. |

**SMART chart history** displays available source records even when their codes do not match perioperative milestones. The protected chart is never filled with simulated timestamps.

### Measurement definitions and limits

| Metric | Definition |
| --- | --- |
| Actual OR time | Recorded patient in-room to out-of-room; not the surgeon's personal presence. |
| Expected OR time | Separate simulated scheduling estimate (100–150 minutes). Live scheduled duration is not mapped. Variance = actual minus expected; comparison totals require both values. |
| OR turnover | Previous patient out to next patient in, in the same OR and day. Default target is 30 minutes, adjustable for review. Missing or overlapping cases can prevent measurement. |
| Pre-Op preparation | Pre-op arrival to pre-procedure complete; ready-to-OR = pre-procedure complete to OR arrival. OR arrival is not a recorded pre-op departure. |
| PACU flow and stay | Arrivals/departures count on their actual local event dates, including overnight. Stay duration requires valid arrival and end times. |
| Billing handoff | One row per accessible case for the operation day, including documentation gaps; milestones in workflow order followed by review results. This does not adjudicate claims, code charges or submit bills. |

Unknown operation dates cannot be assigned to a daily census. Missing or invalid intervals are excluded from relevant calculations, not counted as zero. Simulated metrics and timing targets must not be used to judge real staff or clinical care.

## 5. Responsible development

PeriopPulse is a static, read-only educational prototype. The public site must be used only with the synthetic SMART Health IT sandbox and generated training records. The public name lists do not establish real clinical identities or specialties.

- No embedded passwords, API secrets or production client credentials are required. Do not put secret values into GitHub source, screenshots, exports, logs or demonstration recordings.
- SMART sign-in and approval are mandatory for the public app. The staff selector and automatically generated care-team assignments are simulation-only display logic, not production role authorization.
- The authorized FHIR server determines real access. A hospital deployment would require approved role mapping, security review, app registration, clinical validation and appropriate access controls.
- Training timestamp corrections and notes are only held in memory and never written to the FHIR server. Live chart corrections must take place in the source EHR.
- Reports are downloaded locally and manually handed off; the app does not send emails, transmit billing files or submit claims.

### Where data is stored

There is no app-owned database in the public GitHub Pages deployment.

| Data | Location and retention |
| --- | --- |
| FHIR source records | Remain on the SMART sandbox or authorized EHR server; the app does not write them back. |
| Chart previews, simulated event times, assignments, edits and delay notes | Browser page memory. Reloading or ending the session discards those unsaved values; the sample workflow can be regenerated. |
| Selected sandbox role and work date | Browser session storage for the current tab so the selection survives the authorization redirect. |
| OAuth state and tokens | Managed by the SMART SDK in browser session storage. **End session** clears session storage locally; it does not revoke the token remotely or sign the user out of the EHR. |
| Exported CSV and Excel reports | Saved in the browser's Downloads folder or selected destination. Files and any synced copies remain until the user deletes them. |

Browser storage is shared by origin across site paths. Browser recovery, caches and server logs can have separate retention policies. A real deployment requires an approved dedicated origin and institutional policies for access, retention and report handling. Storage details are documented here rather than added to the application dashboard.

## 6. Kill the Clipboard (optional)

**Not applicable to the patient-facing requirement.** PeriopPulse is a clinician/staff-facing workflow, not a patient intake, patient-controlled sharing, IPS, SMART Health Links or QR-code application.

It nevertheless reduces duplicated *staff* transcription by retrieving available FHIR data, displaying charted event times, calculating durations and allowing daily reports to be exported rather than retyping the same values into spreadsheets. This does not claim completion of the optional patient-facing credential requirement.

## Source code and local development

| File | Responsibility |
| --- | --- |
| [`launch.html`](launch.html) | Sandbox role/date selection and SMART authorization request. |
| [`index.html`](index.html) | SMART callback, FHIR reads, simulated census, chart checks, operational reports and exports. |
| [`smart-config.js`](smart-config.js) | Requested scopes, approved EHR issuer/role configuration, and census permission checks. |
| [`sandbox-training.js`](sandbox-training.js) | Public sample data retrieval and independent simulated surgical workflow. |
| [`billing-areas.js`](billing-areas.js) | Perioperative area documentation checks used in billing reconciliation. |
| [`styles.css`](styles.css) | Responsive layout, visual status cues and hourly report charts. |
| [`dashboard.test.cjs`](dashboard.test.cjs) | Repository's legacy automated tests; earlier controls and report categories require updating before this suite is used as validation of the current interface. |
| [`docs/SMART-APP-REGISTRATION.md`](docs/SMART-APP-REGISTRATION.md) | EHR registration and scope guidance. |
| [`docs/credential-demo.md`](docs/credential-demo.md) | Demonstration recording outline. |

For local development, clone the repository, then from its root run:

~~~sh
python3 -m http.server 8000
~~~

Open `http://localhost:8000/launch.html`. SMART authorization and sample data retrieval require network access. A local SMART authorization callback requires a matching registered redirect URI. The published reviewer launch above is recommended for authorization testing.

GitHub Pages serves the static files from the `main` branch at the repository root. [Health check](https://jj1323.github.io/smart-app-alt/health.html).

## Reviewer and submission checklist

- [ ] The launch link opens on a clean browser tab and the SMART sandbox approval completes. Direct links and declined authorization do not open the workspace; ending the session requires a new sign-in.
- [ ] The reviewer can open **View SMART chart**, identify the selected patient and explain the returned FHIR resource counts.
- [ ] The reviewer can reproduce the simulated chart status, hourly flow chart and overnight data export using a December 2026 work date.
- [ ] The demo explains the distinction between protected source data and generated operational records, the actual scopes, OAuth/PKCE behavior, limitations and read-only access.
- [ ] The recorded demonstration contains no token values, credentials, real patient information or unapproved browser storage/network content.
- [ ] The application, source repository and accessible recorded video links are ready for submission.
- [ ] A second reviewer can follow these steps without assistance. If an external sandbox prompt changes, revise the launch instructions before submitting.
