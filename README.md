# PeriopPulse

A clinician-facing SMART on FHIR R4 workspace for procedure teams to review operation event times in an EHR patient chart. Live mode reads Patient, Procedure, Observation, and Encounter resources from the authenticated FHIR server and uses SMART clinician context when available. Searches follow every result page. Bundled Synthea cases are used only after a staff member explicitly enters the training preview.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | EHR SMART redirect target and provider-facing OR/PACU dashboard. |
| `styles.css` | Responsive visual styles for the dashboard and training workspace. |
| `smart-config.js` | Public SMART client ID, redirect URI, and requested scopes for EHR launch. |
| `health.html` | Static hosting smoke check. |
| `synthea-demo-data.js` | Synthetic Patient, Procedure, and perioperative event examples. |
| `december-2026-demo-data.js` | 31 fictional daily OR/PACU training cases dated December 1–31, 2026. |
| `.nojekyll` | Serves the files as-is on GitHub Pages. |
| `docs/SMART-APP-REGISTRATION.md` | SMART on FHIR scopes, EHR registration checklist, and access limitations. |

## Launch and publish

With the hospital client ID blank, the HTTPS deployment root starts SMART Health IT sandbox practitioner login. After successful SMART Health IT authorization, the synthetic RN overview opens with December 2026 reports. Use **Change training role** for Provider or Anesthesia, or **View SMART chart** to leave training and fetch the authorized sandbox patient. The simulation role has no effect on SMART permissions. Use simulated data only. Visit `./?training=1` for local training or `./launch.html` for manual sandbox launch and sample patient selection.

Launch the app from an authorized EHR clinician session with a patient chart in context. The hospital workflow is clinician-facing. Set the EHR-issued public client ID in `smart-config.js`, and register the `redirectUri` shown there with the EHR. The app starts OAuth authorization from the EHR's `iss` and `launch` parameters, then completes the callback with the same redirect URL. Configure the EHR app registration for `launch launch/patient openid fhirUser patient/Patient.read patient/Procedure.read patient/Observation.read patient/Encounter.read user/Patient.read user/Procedure.read user/Observation.read user/Encounter.read user/Practitioner.read user/PractitionerRole.read`. The `launch` scope requests EHR launch context; `launch/patient` requests patient context. The `patient/` scopes support the active chart; the `user/` scopes let provider and charge-nurse dashboards search across charts. Without user-level chart scopes, the dashboard can show only charts available to the active SMART session. Never put a client secret in this static application.

To publish on GitHub Pages, select **Settings → Pages → Deploy from a branch**, then choose `main` and `/(root)`. The default project site URLs are:

| Page | URL |
| --- | --- |
| App | `https://<owner>.github.io/<repo>/` |
| Health check | `https://<owner>.github.io/<repo>/health.html` |

## Run locally

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/`. Training mode works with the bundled synthetic data; live SMART launches require the app to be registered with an EHR.

## Provider and RN staff sign-in

The training entry screen offers two staff roles. A provider selects a fictional provider account and is taken directly to **My assigned patients**, filtered using the browser-stored synthetic patient-to-provider assignments. An RN selects one of the sample RN accounts and is taken directly to **RN all-patient overview**, which lists every synthetic patient and shows the assigned provider beside each patient, with chart status and actionable timeline alerts. The RN overview is read-only and does not expose the provider assignment editor. The RN roster includes PACU, circulating, recovery, float, and charge-RN examples.

This front-end training sign-in is not production authentication: it has no password verification, identity proofing, or server-side session. Real staff must authenticate through the hospital's SMART on FHIR / single sign-on launch, and the EHR/backend must enforce provider-versus-RN authorization and patient-level access. Browser-local demo assignments are not written to the EHR. The current synthetic RN view demonstrates the requested all-patient workflow; live RN access requires an authorized EHR role and suitable FHIR scopes/search access.

## Provider sign-in and patient assignments

The app uses the authorized SMART on FHIR launch to identify a live clinician; the fictional provider selector is a training-only sign-in and does not authenticate a real user. In a live provider dashboard, charts are filtered to patients associated with the signed-in Practitioner or PractitionerRole through Encounter participants/care-team members, Procedure performers, or Patient.generalPractitioner references. Charts without a matching provider assignment are not shown in that provider view. The charge-nurse area census remains unfiltered so it can account for all patients returned to the SMART session.

In synthetic training mode, each case receives a default provider assignment. The **Assign training patients to providers** panel lets the user select a provider and one or more patient records and save those assignments in browser-local storage. Signing in as a different fictional provider changes the provider dashboard to that provider's assigned patients. These demo assignments are local to the browser and do not write to the EHR. Persistent assignment management for live patients must be performed in the EHR or a separately authorized backend; this static app does not create or modify live Encounter care-team assignments.

Training users can add or correct milestone times in the patient chart. These edits are kept in the current browser session for synthetic cases only; live EHR charts remain read-only, and no edits are written to the EHR.

## Time display and December 2026 training month

All event timestamps displayed in the app, provider view, dashboards, reports, and CSV exports use a 24-hour clock (`HH:mm`) in the browser's local time zone. The Reports tab shows daily PACU arrivals and departures, daily patient details, and nurse productivity. Choose a nurse or all nurses and select Daily or Monthly to export the displayed summary as CSV. Individual patient review always uses Operation day. Choose **Operation month** and **Pull monthly PACU report** to download all accessible operation records for that month, independent of nurse and day filters. The CSV includes local arrival and departure timestamps and 24 hourly totals. Overnight departures count with the original operation month. Missing timestamps stay blank and do not contribute to hourly counts. The daily Excel billing handoff remains separate. Reports include only charts accessible to the current SMART session.

The provider demo includes 31 fictional training cases dated December 1–31, 2026, one case per day. Choose a case in the **December 2026** group to inspect its chart. The monthly report can include all 31 cases at once. In Reports, choose an Operation day to review hourly In PACU arrivals and PACU End departures and export the daily Excel billing handoff; choose an Operation month for monthly nurse summaries and CSV export. PACU patient-time is elapsed time between arrival and departure, not hands-on nursing time. Nurse totals include only cases attributed to one nurse; ambiguous and missing attributions are shown separately in patient details. Excel includes every accessible chart for the selected date, even when chart times are missing or out of order. Some cases intentionally have missing or out-of-order PACU milestones and extended PACU intervals so users can verify warning behavior. These are synthetic test records only; they are not live patient data and are never written to an EHR. Live clinical data continues to come only from an authorized SMART on FHIR EHR session.

## Status rules

- **Provider** checks Incision and Closing. **Anesthesia** checks Anesthesia MD Ready, Anesthesia Start, Induction and Anesthesia End. Choose the role at demo login or switch the dashboard Review selector. SMART sessions default to Provider. Both views exclude recovery milestones. Yellow indicates missing or incomplete times and red indicates reversed intervals or out-of-order times within the selected review.

On the clinical dashboard, choose **Review** and **Operation month**, then pull the monthly CSV. The download uses the current dashboard scope before search and status filters. It lists the first usable timestamp for each review milestone per chart. Provider hourly totals count Incision and Closing. Anesthesia totals count Anesthesia Start and Anesthesia End. MD Ready and Induction appear only in patient details. Each endpoint counts independently in its local hour, including overnight ends. Missing endpoints stay blank. If no operation date is available, the report uses the role’s start date or earliest usable role milestone.

Run `node dashboard.test.cjs` to check role-specific timing and RN delay behavior.

- **RN and charge views:** retain PACU transition alerts and reports. Green means out-of-room, in-PACU, discharge-criteria-met, and out-of-PACU times are present and ordered; yellow means one or more required times is missing or unusable; red means a required PACU event is out of order. Warnings name the affected event and its time.

The daily report includes nurse name, patient name, MRN, out-of-room time, in-PACU time, discharge-criteria-met time, and out-of-PACU time. Choose any operation date to pull or download it as CSV. The charge nurse dashboard includes all charts available to the SMART session with an operation event or encounter on the selected date, including encounter patients with no recorded operation events so their four required transitions show as missing. The date is taken from out-of-room time, then Procedure time, then encounter start if operation times are absent. The dashboard summarizes complete charts, missing required times, out-of-order charts, and PACU intervals over 30 minutes. Broad reports require user-level patient, procedure, observation, and encounter access; without it, the report is limited to charts available to the active SMART session. Confirm the source chart when resolving an alert.

## Synthetic anesthesia example

Select a training role and patient, then choose **Continue to dashboard** to preview a synthetic case without launching SMART or accessing an EHR chart. The selector includes the eight curated Synthea examples and additional fictional training scenarios. Demo clinicians include characters from *ER* and *Grey’s Anatomy*. This selector is not an authentication system: it collects no password and grants no access to real records. Live access still requires an authorized EHR SMART launch. Patient and Procedure records are curated from Synthea 4.0.0 FHIR R4 output generated with seed `8141725` and population setting `200`; Little Mermaid names are display aliases.

| Demo patient | Synthea procedure |
| --- | --- |
| Ariel | Cesarean section |
| Prince Eric | Surgical manipulation of knee joint |
| King Triton | Cardiopulmonary bypass operation |
| Sebastian | Cardiopulmonary bypass operation |
| Flounder | Cesarean section |
| Ursula | Cardiopulmonary bypass operation |
| Scuttle | Cesarean section |
| Grimsby | Cardiopulmonary bypass operation |

Each case keeps its generated Synthea Patient and completed Procedure event time. Anesthesia assessment, anesthesia start, induction, incision, closure, anesthesia end, out-of-operating-room, PACU arrival, PACU discharge criteria met, and out-of-PACU events are FHIR Observations with synthetic offsets around that generated Procedure time. These added checkpoints do not represent Synthea-authored clinical events. The event table attributes each step to a synthetic anesthesiologist, procedure surgeon, circulating nurse, or PACU nurse. The app visibly labels the records as synthetic.

The curated records and checkpoint offsets are bundled in `synthea-demo-data.js` for static hosting. To regenerate the population with Synthea, use the same release and seed with `-p 200` and FHIR export enabled; the eight cases are selected from that generated population.
