# PeriopPulse

PeriopPulse is a SMART on FHIR R4 workspace for reviewing perioperative event times, tracking patient flow and preparing productivity reports.

## Reviewer launch instructions

1. Open [PeriopPulse](https://jj1323.github.io/smart-app-alt/) in a new browser tab with JavaScript and session storage enabled. [Source code](https://github.com/JJ1323/smart-app-alt) is on main. Use only simulated information.
2. Choose **Surgeon**, **Anesthesia** or **Nurse**, select a **Work date** (defaults to today), and select **Continue to SMART sign-in** to start the SMART Health IT R4 practitioner launcher. Keep the preset clinician and select **Login**. No configuration entry, hospital account or real password is needed.
3. Select a sample patient (for example, Mr. Geoffrey Abbott), then **Approve** the sandbox read permissions. The browser returns to PeriopPulse. The selected workspace opens automatically.
4. Explore **Reports** for the simulated workflow. Return to the census and select **View SMART chart** to open the patient chosen at authorization. This step is essential to demonstrate protected FHIR reads. Check the patient identity, returned record counts and role-specific milestones. Filter SMART chart history by record type to explore results even when no surgical milestones match.
5. To restart, use **End session** and reopen the starting URL. If authorization was cancelled, reopen the starting URL. The training shortcut bypasses SMART and cannot demonstrate authorization.

## 1. Working app and clear purpose

Surgeons, anesthesia clinicians and PACU nurses need to identify gaps in perioperative documentation. Beyond a starter patient display, PeriopPulse groups events by workflow, checks timestamp order and shows role-specific reviews. Managers can inspect hourly patient flow and export daily or monthly productivity summaries from the simulation.

## 2. FHIR data retrieval and use

See [index.html](index.html) functions **openAuthorizedWorkspace**, **loadRecord**, **search**, **readProvider** and **eventFromResource**. View SMART chart calls client.patient.read() for Patient/{id} from launch context. The authorized client searches Procedure, Observation and Encounter by subject=Patient/{id} and patient={id}, requesting 100 per page. It combines pages, checks subject references and removes duplicates by resource type and ID. Procedure performed times and Observation effective times become candidate events. Encounter supplies visit context. The available SMART user reference drives client.user.read() for clinician attribution.

The initial simulation uses [sandbox-training.js](sandbox-training.js) to read public Patient and Practitioner samples separately. It never forwards the SMART token there. The sample roster and generated times are independent of the authorized chart. See [resource uses](#fhir-resources).

## 3. SMART workflow and settings

| Show this code | Explain this step |
| --- | --- |
| [launch.html](launch.html) authorize | Standalone clinician launch uses the preset sandboxIss value, an R4 FHIR base under https://launch.smarthealthit.org/v/r4/sim/ ending in /fhir. The encoded segment configures the simulation. The SMART client discovers authorization and token endpoints from the issuer's .well-known/smart-configuration. |
| [launch.html](launch.html) FHIR.oauth2.authorize() | The fhirclient 3.0.1 browser SDK starts the redirect. Public client ID perioppulse-sandbox identifies this app. It provides neither a secret nor permission to read records. The redirect URI https://jj1323.github.io/smart-app-alt/index.html must match the allowed callback so the code returns to the intended app. |
| [smart-config.js](smart-config.js) sandboxScopes and scopes | launch/patient asks for the selected patient and launch/encounter requests visit context when available. openid requests identity and fhirUser requests the signed-in user's FHIR reference. |
| Patient permissions | patient/Patient.rs reads demographics, patient/Procedure.rs finds procedures, patient/Observation.rs finds recorded observations and patient/Encounter.rs finds visits. Each .rs permits read and search within the patient context. |
| Clinician permissions | user/Practitioner.rs supports clinician identity and user/PractitionerRole.rs supports role and organization lookup within the user's rights. The server may grant less than requested. No write or offline access is requested. |
| [index.html](index.html) initializeSmartLaunch and loadRecord | After approval the server redirects with a short-lived code and state. FHIR.oauth2.ready() restores launch state, handles the code exchange at the token endpoint and returns a client with patient context. The SDK attaches the access token to authorized FHIR requests such as client.request(). Show these functions in source code and keep live credentials off screen. |

The optional [EHR configuration](docs/SMART-APP-REGISTRATION.md) is separate. It receives iss and launch from an EHR. It is unnecessary for the reviewer workflow.

## 4. Accurate and understandable information

The SMART chart distinguishes returned records from events matching the selected role. A failed search can leave partial data. Two failed queries for a type display unavailable. Zero matches only describes the accessible results. Unresolved subjects, unsupported codes and missing or incomplete times can limit the timeline. A missing milestone does not prove care was omitted. The simulation supplies illustrative times only in the separate simulation workspace.

## 5. Responsible development

Use synthetic sandbox records only. Keep secrets, authorization codes, passwords and tokens out of source, screenshots, logs and recordings. Crop out the address bar and never record network headers or browser storage. The public client needs no embedded secret. Simulation assignments do not enforce security. Generated durations and productivity reports cannot establish real staff performance. The prototype has no clinical validation or EHR write-back. Review the storage details below.

## 6. Not applicable

The workflow is for clinical staff. It does not include patient-facing intake or patient-controlled health information sharing.

[Credential demonstration outline](docs/credential-demo.md)

## Where data is stored

The public GitHub Pages deployment serves static files and has no application database. Use sample data only on the public site.

| Data | Location and retention |
| --- | --- |
| Source records | The SMART FHIR server or EHR retains the original records. The sandbox workspace also reads public sample patients and practitioners from r4.smarthealthit.org. The app does not write changes back. |
| Charts, simulated surgical times, edits, delay notes and report previews | Browser page memory. Reloading or ending the session discards unsaved work. Simulated times can be generated again. |
| Sandbox role and work date | Browser session storage for the SMART sandbox launch; work date defaults to today. |
| OAuth state and tokens | The SMART client uses browser session storage for the tab. **End session** clears session storage locally. It does not revoke tokens or sign out of the EHR. |
| Sandbox assignments | Surgeon, anesthesia and nurse assignments are generated automatically from the sandbox roster in browser page memory. They are regenerated when the roster loads and are not saved by the app to browser local storage or written to the EHR. |
| Exported reports | Files may include names, identifiers and timestamps. They remain in Downloads or the selected destination until you delete them, including any synced copies. |

Browser storage is shared by origin across site paths. Use a dedicated approved origin for a clinical deployment. Browser recovery, caches and server logs may retain additional information under their own policies.

## FHIR resources

| Resource | How PeriopPulse uses it |
| --- | --- |
| `Patient` | Identifies the patient and supplies demographics for the census and chart. |
| `Practitioner` | Identifies clinicians when available and supplies sandbox doctor names for the Surgeon and Anesthesia roles. |
| `Procedure` | Describes the procedure and supplies its recorded date, time or start and end times. |
| `Observation` | Supplies timestamped milestones such as incision, closing and PACU arrival when the source records them. |
| `Encounter` | Identifies active visits for the census and supplies room locations and care team assignments when recorded. |
| `PractitionerRole` | When SMART returns this resource for the signed-in clinician, PeriopPulse displays the role, practitioner and organization when available. It also uses the linked practitioner reference to match patient assignments. |

Access depends on the permissions granted by the FHIR server.

The simulation uses patient and doctor names from SMART Health IT. PeriopPulse generates the surgical events, timestamps, nurse names and staff assignments locally. It keeps these separate from the authorized chart.

## Reducing manual documentation

PeriopPulse reduces staff transcription by reusing available chart data. For example, a nurse can review PACU arrival and departure times, see the calculated stay and export the daily Excel handoff without copying the same times onto a paper worksheet. Missing or out-of-order times remain visible for review.

The integration is read-only. Staff must correct source records in the EHR. Exporting a report downloads a file and does not submit billing data.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | EHR SMART redirect target and provider-facing OR/PACU dashboard. |
| `styles.css` | Responsive visual styles for the dashboard and training workspace. |
| `smart-config.js` | Public SMART client ID, redirect URI, and requested scopes for EHR launch. |
| `health.html` | Static hosting smoke check. |
| `sandbox-training.js` | Read-only SMART Health IT patient roster and simulated perioperative timeline generator. |
| `.nojekyll` | Serves the files as-is on GitHub Pages. |
| `docs/SMART-APP-REGISTRATION.md` | SMART on FHIR scopes, EHR registration checklist, and access limitations. |

## Launch and publish

With the hospital client ID blank, select the role on the launch page. The role and work date stay in browser session storage for this tab. After authorization, PeriopPulse opens the selected workspace for that work date. December 2026 contains simulated cases; other dates can show an empty census. Use **View SMART chart** to fetch the authorized sandbox patient. The simulation role has no effect on SMART permissions. Use simulated data only. Visit `./?training=1` for local training or `./launch.html` for manual sandbox launch and sample patient selection.

Launch the app from an authorized EHR clinician session with a patient chart in context. The hospital workflow is clinician-facing. Configure the exact FHIR base URL in `ehrIssuer`, map active PractitionerRole codes in `workspaceCodes`, set the EHR-issued public client ID in `smart-config.js`, and register the `redirectUri` shown there with the EHR. The app starts OAuth authorization from the EHR's `iss` and `launch` parameters, then completes the callback with the same redirect URL. See [SMART registration](docs/SMART-APP-REGISTRATION.md) for read-only scopes. Hospital launches default to one patient. Enable `enableCensus` only for approved multi-patient workflows. Never include a client secret.

To publish on GitHub Pages, select **Settings → Pages → Deploy from a branch**, then choose `main` and `/(root)`. The default project site URLs are:

| Page | URL |
| --- | --- |
| App | `https://<owner>.github.io/<repo>/` |
| Health check | `https://<owner>.github.io/<repo>/health.html` |

## Run locally

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/`. Training mode requires network access to the SMART sandbox; live SMART launches require the app to be registered with an EHR.

## Training roles

Choose Surgeon, Anesthesia or Nurse and a work date. The direct training sign-in also lets you select a staff member. No patient selection is required to open the daily census. My patients, unit census and charge nurse dashboards show only the selected work date, including their totals and alerts. Use the PeriopPulse logo to return home and choose a different date. Daily reports default to the selected date; separate report filters and monthly exports remain available. An EHR launch defaults to today.

This front-end training sign-in is not production authentication: it has no password verification, identity proofing, or server-side session. Real staff must authenticate through the hospital's SMART on FHIR / single sign-on launch, and the EHR/backend must enforce provider-versus-RN authorization and patient-level access. Automatically generated demo assignments are not written to the EHR. The current synthetic RN view demonstrates the requested all-patient workflow; live RN access requires an authorized EHR role and suitable FHIR scopes/search access.

## Provider sign-in and patient assignments

The app uses the authorized SMART on FHIR launch to identify a live clinician; the sandbox doctor selector is a training-only sign-in and does not authenticate a real user. In a live provider dashboard, charts are filtered to patients associated with the signed-in Practitioner or PractitionerRole through Encounter participants/care-team members, Procedure performers, or Patient.generalPractitioner references. Charts without a matching provider assignment are not shown in that provider view. The charge-nurse area census accounts for all accessible patients with an operation date matching the selected work date; charts with no usable operation date are excluded.

In synthetic training mode, each case receives separate Surgeon and Anesthesia assignments from two non-overlapping rosters of SMART R4 Practitioner records (up to ten doctors per role). The assignments and specialties are simulated. Nurse names remain fictional. The app automatically assigns patients to surgeons, anesthesia providers and fictional nurses from the available sandbox roster. No manual assignment panel is needed, and assignments are not persisted across page reloads. Signing in as a different fictional provider changes the provider dashboard to that provider's assigned patients. These demo assignments are local to the browser and do not write to the EHR. Persistent assignment management for live patients must be performed in the EHR or a separately authorized backend; this static app does not create or modify live Encounter care-team assignments.

Training users can add or correct milestone times in the patient chart. These edits are kept in page memory for synthetic cases only and are discarded on reload; live EHR charts remain read-only, and no edits are written to the EHR.

## Time display and training year

All event timestamps displayed in the app, provider view, dashboards, reports, and CSV exports use a 24-hour clock (`HH:mm`) in the browser's local time zone. The Reports tab shows daily PACU arrivals and departures, daily patient details, and nurse productivity. Choose a nurse or all nurses and select Daily or Monthly to export the displayed summary as CSV. Individual patient review always uses Operation day. Choose **Operation month** and **Pull monthly PACU report** to download all accessible operation records for that month, independent of nurse and day filters. The CSV includes local arrival and departure timestamps and 24 hourly totals. Overnight departures count with the original operation month. Missing timestamps stay blank and do not contribute to hourly counts. The daily Excel billing handoff remains separate. Reports include only charts accessible to the current SMART session.

Training loads up to 372 distinct patients from the public SMART Health IT R4 Patient endpoint, with up to 12 simulated cases per day in December 2026. Patient demographics and doctor names come from the sandbox. No SMART access token is sent to the public endpoint. Simulated timestamps, staff assignments and edits remain separate from the authorized chart. The public roster may change between launches. If the sandbox is unavailable, retry loading the roster. There is no local patient fallback.

## Status rules

- **Surgeon** checks Incision and Closing. **Anesthesia** checks Anesthesia MD Ready, Anesthesia Start, Induction and Anesthesia End. Choose the role at demo login; return home to switch roles. Hospital launches use the configured EHR role mapping. Both views exclude recovery milestones. Yellow indicates missing or incomplete times and red indicates reversed intervals or out-of-order times within the selected review.

Sign in with the desired staff role, then open **Reports** and choose the monthly care report's **Operation month** to pull the CSV. The download uses the current dashboard scope before search and status filters. It lists the first usable timestamp for each review milestone per chart. Surgeon hourly totals count Incision and Closing. Anesthesia totals count Anesthesia Start and Anesthesia End. MD Ready and Induction appear only in patient details. Each endpoint counts independently in its local hour, including overnight ends. Missing endpoints stay blank. If no operation date is available, the report uses the role’s start date or earliest usable role milestone.

Run `node dashboard.test.cjs` to check role-specific timing and RN delay behavior.

- **RN and charge views:** retain PACU transition alerts and reports. Green means out-of-room, in-PACU, discharge-criteria-met, and out-of-PACU times are present and ordered; yellow means one or more required times is missing or unusable; red means a required PACU event is out of order. Warnings name the affected event and its time.

## Operational reports

- **OR Efficiency** combines surgeon OR time, room turnover and individual case details under one tab. Select a daily, monthly or yearly period shared by all sections. The summary cards show total accessible cases, average room turnover, and average expected and actual OR duration across comparable cases. The surgeon filter applies only to surgeon utilization and case detail, not unit-wide summary cards or room turnover. The summary compares expected OR duration to recorded patient in-room to out-of-room minutes by assigned surgeon, reporting variance (actual minus expected) and cases over the estimate. Only cases with both valid intervals and expected duration contribute to comparison totals; all valid actual OR intervals are included in recorded OR totals. Simulation assigns each case a separate example expected duration (100–150 minutes), independent of recorded timestamps. Live records without a mapped scheduling duration show expected time as not documented; no estimated value is inferred from actual times. Physician Start to Physician End minutes are totaled separately. Case detail includes missing, reversed, ambiguous and overlapping interval warnings; incomplete or invalid intervals are excluded from timed totals. Overlapping case durations are summed as allocated case time, not unique physician presence or scheduled block time. Both summary and case detail export to CSV.
- **Anesthesia** includes daily and monthly downloads. The daily anesthesia table also appears under **Daily reports** with all required anesthesia milestones in chronological order. Daily reports are arranged by pre-procedure, anesthesia, intra-op, PACU and Phase II. The monthly CSV groups starts and ends by local hour.
- **Pre-Op** reports hourly facility arrivals, pre-op arrivals, nursing preparation completion, pre-procedure completion and OR arrivals for a selected day, month or year. The patient detail report lists recorded pre-op milestones, preparation time, ready-to-OR time, total pre-op-to-OR time and missing or out-of-order documentation. Hourly counts use the actual local event date; case details include cases with a matching operation date or recorded pre-op event in that period. OR arrival is a recorded transition into the OR, not assumed pre-op departure. Both tables have CSV exports. A grouped hourly bar chart uses the same five event-count series as the hourly table.
- **PACU** groups arrivals and departures into 24 local hours for a day, month or year. Each event counts on its own date, even overnight. Annual totals cover available data only. The simulation covers December 2026. Its arrivals/departures bar chart uses the same period and counts as the hourly table.
  - The **OR turnover** section measures same-day gaps between consecutive recorded cases in the same room. The adjustable 30-minute default is an example review threshold. Verify scheduled gaps, missing records and cleaning needs before attributing a delay. The target is independent of PACU discharge timing.
- **Daily Reports & Billing** combines the daily department reports and consolidated billing reconciliation in one tab for overnight handoff. Each department (pre-procedure, anesthesia, intra-op, PACU, Phase II) retains a separate table and CSV export. The daily billing Excel export includes all accessible cases for the selected operation day, including charts with documentation gaps. Exports are manually downloaded for morning handoff; the app does not send files. Billing reviews pre-procedure, intra-op, anesthesia, PACU and Phase II documentation. Billing reconciliation and the daily Excel handoff list event-time columns in perioperative workflow order, with interleaved anesthesia and surgical milestones followed by PACU, Phase II and chart verification; review results come last. Missing pathway data requires verification. These are local demonstration checks and do not determine coverage, code charges or submit claims. The separate overnight workflow uses offline synthetic cases.
