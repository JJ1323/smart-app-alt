# PeriopPulse

**[Launch PeriopPulse](https://jj1323.github.io/smart-app-alt/launch.html)** · **[GitHub repository](https://github.com/JJ1323/smart-app-alt)**

## Launch instructions — start here

Use the published app with the **SMART Health IT R4 sandbox**. No hospital account, real patient information, client registration, or manual configuration is needed for this demonstration. JavaScript, session storage and an internet connection are required. **SMART sign-in and approval are required before any dashboard, chart or report opens.**

1. Open [launch.html](https://jj1323.github.io/smart-app-alt/launch.html).
2. Under **Choose your workspace**, choose **Nurse**. Set **Work date** to **December 5, 2026**.
3. Click **Continue to SMART sign-in →**. On the sandbox **Practitioner Login** page, choose a demo practitioner (for example, Aaron Hale) and click **Login**. No real password is required.
4. On the sandbox **Select Patient** page, select a synthetic patient (for example, Geoffrey Abbott, if listed). This supplies the authorization context; it does not choose the patient roster for the workday. Review the requested permissions on **Authorize App Launch**, then click **Approve**.
5. Wait for PeriopPulse's **Staff sign-in** screen. Confirm **Nurse** and the same work date, select **Nurse Sarah Bennett · Charge RN**, then click **Continue to Nurse dashboard**.
6. A successful launch displays **Charge nurse census**, the selected date, and **SMART authorization active · Authorized sample record**, with counts of Procedure, Observation and Encounter resources. The charge nurse board shows the simulated unit census, normally 12 cases for this date.

### First action to confirm the app works

- In the census, set **Show → Missing times**. The December 5 simulation has two missing-time cases when the full sample roster loads.
- Select **Open chart** on either case. Under **Procedure workflow checkpoints**, the missing PACU discharge criteria time displays **Not documented — time missing**. The chart explains the missing step.
- Click **Back to dashboard**, then **Reports → Daily Reports & Billing**. Under **Overnight billing handoff**, confirm the date is December 5 and select **Export daily billing Excel**. The export includes all accessible cases for that day, including those with missing or out-of-order times.

The launch, filter and chart review were tested, and the Excel download was triggered successfully on December 30, 2026 using the deployed app. Sandbox names and authorized resource counts may vary with the selected record.

### Other examples to try

- Set **Show → Out of order** or **All patients** to review chronology errors, complete records and PACU interval warnings.
- Use the PeriopPulse logo or **Switch role / date** to choose a surgeon, anesthesia clinician or another nurse. Individual staff see **My patients** by default and can select **All unit patients**. Assignments are created automatically for the simulated workday.
- In **Reports**, explore OR Efficiency, Anesthesia and PACU. The daily billing and PACU reports include transportation request, arrival and transporter fields.
- Select **End session** when finished. Sign in again to reopen the workspace.

The simulated roster contains up to 372 synthetic patients, with up to 12 cases per day in December 2026. If no cases appear, choose an available December date. If sandbox access is denied, expires or fails to load, follow **Restart SMART sign-in** or **Retry sandbox** when offered. Do not enter hospital credentials.

## 1. Working app and clear purpose

PeriopPulse supports surgeons, anesthesia clinicians, registered nurses, charge nurses, perioperative managers and patient services coordinators. Missing, incorrect and out-of-sequence perioperative documentation can make OR logistics, timestamp reconciliation and morning billing preparation harder. The app consolidates event times across Pre-Op, Anesthesia, Intra-Op, PACU and Phase II and highlights documentation that needs review.

The starter app displayed a patient record. PeriopPulse adds role-specific dashboards, a searchable daily census, automatic simulated staff assignments, event-time validation, patient-flow visualizations and daily billing exports. Use **Find patient** to search by name or ID, or **Show** to narrow the list.

| Team member | What they can review |
| --- | --- |
| Surgeon | Seven steps during surgery, from entering the OR to completing room cleanup |
| Anesthesia clinician | Eleven events, including equipment checks, induction and the end of anesthesia |
| Registered nurse (RN) | Recovery times and missing entries for individual patients |
| Charge nurse | Cases that need attention across the unit |
| Manager | Patient volume by hour, room turnover and time spent in the OR |
| Patient services coordinator | Daily records and missing details for the next morning’s billing review |

### Reports

| Reports tab | What you’ll find |
| --- | --- |
| **Overview** | Daily case counts, recovery times, room turnover and chart completion |
| **Pre-Op** | Arrivals by hour, time spent preparing for surgery and time waiting for the OR |
| **OR Efficiency** | Cases by surgeon, expected and actual OR times, and gaps between cases in the same room |
| **Anesthesia** | Daily case details and a monthly download with starts and ends by hour |
| **PACU** | Arrivals and departures by hour, recovery stays, nurse activity and case-level milestone review with missing, out-of-order and interval flags |
| **Daily Reports & Billing** | Separate Pre-Procedure, Anesthesia, Intra-Op, PACU and Phase II CSV reports, billing reconciliation and a consolidated daily Excel billing report |

Daily Excel billing, billing reconciliation, daily PACU CSV and monthly PACU patient-level CSV include the transportation request placed time, arrival time and transporter name from the recorded arrival performer when available. Missing transportation fields are marked **Not documented**; multiple distinct timestamps require review.

Use **Operation day** for daily reports and **Operation month** for monthly reports. Where available, choose **Yearly** to summarize the records available for that year. The sample year covers December only. Hourly charts and tables use the same counts. Times follow your browser’s local time zone and a 24-hour clock.

### Why PeriopPulse is needed

Accurate perioperative event times support billing reconciliation, reliable clinical records, OR and PACU logistics and performance measurement, and revenue integrity. An event can occur as intended but still be documented late, incorrectly or not at all.

- **Documentation accuracy:** A 2026 observational study of nursing EHR timestamps across 202 surgical cases found a 17.01% overall error rate and delayed documentation for 51.40% of events (Bradley et al., 2026). These findings describe OR nursing documentation of surgical events, not a national surgeon-specific noncompliance rate.
- **Financial impact:** Medicare anesthesia reimbursement incorporates documented time, generally one time unit per 15 minutes (Centers for Medicare & Medicaid Services, n.d., § 50). In a review of 282,432 cases, 25.6% had an anesthesia start time recorded after the in-room time; researchers estimated $703,522 in lost billable revenue over 30 months (Stone et al., 2021). At Yale New Haven Hospital, a quality improvement initiative using monthly education was associated with a decrease in estimated monthly underbilling from $52,302 to $29,300 (Warren et al., 2024). These figures are study-specific estimates, not audited losses or guaranteed savings; the affected revenue may belong to a hospital or anesthesia practice, depending on billing arrangements.
- **Evidence for timely alerts:** A randomized trial found that anesthesia start-time documentation met the study's criteria in 87% of cases in the electronic-alert group versus 41% in the control group (Freundlich et al., 2013). In a separate study at a cancer center, on-time documentation of the immediate preoperative assessment increased from 76% to 88% after an automated alert was introduced (Tollinche et al., 2020).

In contrast to time-based anesthesia professional reimbursement, surgeon professional fees are generally procedure-based (Centers for Medicare & Medicaid Services, n.d., §§ 40, 50). Incorrect surgical and PACU times can nevertheless affect operating room logistics, facility charging where time-based charges apply, efficiency reporting, chart reconciliation and billing workflows. PeriopPulse brings missing, incomplete and out-of-sequence events to the attention of the responsible team and supports documentation review before the daily billing report is prepared. It is designed to support documentation quality, not to determine that care was omitted, establish misconduct or guarantee reimbursement. A clinical pilot and financial evaluation would be needed to demonstrate its actual impact.

## 2. FHIR data retrieval and use

The application uses two clearly separated sources: the **authorized SMART patient context** and a **synthetic training census**. SMART authorization is required for both the dashboard and reports to open. The demo does not use the SMART token to retrieve unrelated patients.

### Authorized requests

The SMART client uses the patient ID supplied by authorization. The requests below use placeholders, never real patient identifiers.

| FHIR resource | Example request | How PeriopPulse uses the response |
| --- | --- | --- |
| Patient | `GET Patient/{patientId}` | Verifies the authorized patient context before the workspace opens. The actual authorized patient's full chart is not displayed in the published simulation. |
| Procedure | `GET Procedure?subject=Patient/{patientId}&_count=100` | Counts returned procedure resources in the SMART authorization summary. Procedure codes and `performedDateTime` or `performedPeriod` support the app's event-time mapping. |
| Observation | `GET Observation?subject=Patient/{patientId}&_count=100` | Counts returned observation resources. Observation codes and `effectiveDateTime`, `effectivePeriod` or `effectiveInstant` support event-time mapping. |
| Encounter | `GET Encounter?subject=Patient/{patientId}&_count=100` | Counts returned encounter resources; visits, periods, locations and participants provide visit/room context when available. |
| Practitioner | `GET Practitioner/{practitionerId}` | Reads the signed-in clinician's identity when the authorized user references a Practitioner. It is not substituted for the selected simulated staff name. |
| PractitionerRole | `GET PractitionerRole/{roleId}` | Reads the role resource if the sandbox user context references a PractitionerRole. The demo's staff role is selected separately, not inferred from clinical permissions. |

In [index.html](index.html):

- `openAuthorizedWorkspace()` checks the token and calls `client.patient.read()` before opening the workspace.
- `collectAuthorizedFhirSummary()` makes authorized requests for Procedure, Observation and Encounter and retrieves available clinician identity using `readProvider()` (`client.user.read()`). The dashboard displays the actual returned counts; a failed search is marked unavailable or partial.
- `search()` requests both `subject=Patient/{patientId}` and `patient={patientId}` for Procedure, Observation and Encounter, follows bundle pagination, validates resource type and patient reference, and removes duplicate resources by type and ID.
- `eventFromResource()` maps FHIR event codes, recorded times, period bounds and performers. These mappings also power the simulated event-time checks.

Procedure, Observation and Encounter relate to the same Patient through their subject references. The SMART user identity is retrieved separately, through the user reference supplied by the SMART client.

### Simulated daily census and event times

In [sandbox-training.js](sandbox-training.js), the app separately retrieves synthetic sample Patient and Practitioner resources from the SMART Health IT public R4 sample endpoint, **without** sending the SMART access token:

~~~text
GET https://r4.smarthealthit.org/Patient?_count=250&_elements=id,name,gender,birthDate,deceased,active
GET https://r4.smarthealthit.org/Practitioner?_sort=given&_count=100&_elements=id,name,active,qualification
~~~

`sandboxRoster()` supplies eligible synthetic patient demographics and `sandboxDoctors()` supplies sample physician names. `buildTrainingCases()` creates FHIR-formatted Procedure, Observation and Encounter objects in browser memory with simulated surgical milestones, OR duration estimates, room assignments, nurse and physician assignments. Each generated resource refers to its corresponding synthetic patient. The chart, timing statuses, patient flow charts and reports use these simulated records. They are not the selected authorized patient's clinical history, and the census does not demonstrate population-wide authorized FHIR access.

## 3. SMART workflow and settings

PeriopPulse's published demonstration uses a **standalone SMART on FHIR R4 authorization-code launch**. The reviewer starts in PeriopPulse rather than in an EHR; the SMART sandbox supplies the authorized patient context after practitioner sign-in.

1. **Find the sign-in service.** [launch.html](launch.html) calls `FHIR.oauth2.authorize()`. It passes the configured issuer, client ID, scopes and redirect URI. The SMART client library discovers the authorization and token endpoints using the issuer's SMART configuration.
2. **Approve access.** The reviewer selects a demo practitioner, then a synthetic patient for the authorization context, and approves the requested read/search permissions. The workspace you chose controls the simulation. The server decides which records you can access.
3. **Return to PeriopPulse.** The sandbox sends the browser back with a short-lived authorization code and OAuth `state`. The library matches the response to the launch request.
4. **Exchange the code.** In [index.html](index.html), `initializeSmartLaunch()` calls `FHIR.oauth2.ready()`. The library exchanges the authorization code for an access token using the PKCE verifier corresponding to the original challenge. Its authorized FHIR client sends the token in the Authorization header for subsequent FHIR requests.
5. **Read the patient record.** PeriopPulse checks for an active token and reads the authorized sandbox patient before opening the simulation. The dashboard’s **SMART authorization active** summary shows the returned resource counts. The separate Staff sign-in screen requires a staff member selection before the dashboard opens. If you decline access or the session expires, sign in again.

### Sandbox settings

| Setting | What the app uses |
| --- | --- |
| Starting page | [Launch PeriopPulse](https://jj1323.github.io/smart-app-alt/launch.html) |
| Launch type | Standalone SMART on FHIR R4 |
| FHIR server (`iss`) | SMART Health IT R4 simulator; exact issuer below. |
| Public client ID | `perioppulse-sandbox` |
| Redirect URI | `https://jj1323.github.io/smart-app-alt/index.html` |
| Client library | `fhirclient@3.0.1`, loaded from jsDelivr. The browser app has no built-in client secret. |

**Exact FHIR base URL (`iss`) configured in [launch.html](launch.html):**

~~~text
https://launch.smarthealthit.org/v/r4/sim/WzIsIiIsIiIsIkFVVE8iLDAsMCwwLCIiLCIiLCIiLCIiLCIiLCIiLCIiLDAsMSwiIl0/fhir
~~~

The deployed sandbox launch was verified to send a PKCE challenge with `code_challenge_method=S256`. The SDK manages the authorization code exchange and matching verifier. The redirect URI returns the browser to `index.html` and must match the value accepted by the authorization server. The client ID identifies PeriopPulse; it is not an access credential. The app checks token presence and expiration before allowing access. PeriopPulse does not display token values or intentionally write them to its application logs.

### Requested scopes

[smart-config.js](smart-config.js) builds the sandbox scope list with `sandboxScopes(true)`. PeriopPulse requests read and search (`.rs`) access; the server determines the granted permissions.

| Scope | Purpose |
| --- | --- |
| `launch/patient` | Request the sandbox-provided patient context. |
| `launch/encounter` | Identify the visit if the server provides one. |
| `openid` | Request the signed-in user’s identity. |
| `fhirUser` | Find the FHIR record for that user. |
| `patient/Patient.rs` | Read the selected patient’s details. |
| `patient/Procedure.rs` | Find that patient’s procedures. |
| `patient/Observation.rs` | Find recorded results and events. |
| `patient/Encounter.rs` | Find visits and locations. |
| `user/Practitioner.rs` | Look up clinicians within the user’s access rights. |
| `user/PractitionerRole.rs` | Look up roles and organizations within those rights. |

The sandbox requests no write, wildcard or offline permissions. Requested scopes are not a guarantee of granted access: the server and signed-in user's permissions determine what is actually available. The app handles unavailable or partial responses; access is not expanded by changing the simulated staff role.

## 4. Accurate and understandable information

### Chart review status

The December simulation rotates scenarios within each 12-case day rather than applying the same error to the entire day. The statuses are calculated from the simulated timestamps, not assigned to patients as fixed labels. Individual required checkpoints display **Recorded**, **Missing time**, or **Out of order**. The chart summary and census reflect the selected role’s timing checks; correction is for training only and does not write to the EHR.

| Status | What to check |
| --- | --- |
| Green · Compliant | The required times for this review are present and in order. |
| Yellow · Needs attention | A time is missing or incomplete, or an interval needs review. |
| Red · Out of order | An event appears to have happened before an earlier step. |
| Not documented, not recorded or — | The app could not find a usable value. |
| Unavailable or one search failed | A request failed. The results may be incomplete. |

A count of zero in the authorized summary means no matching resources were returned by the completed searches. If either search fails, the summary explicitly labels that count as partial; if both fail it displays `unavailable`. A partially returned record or missing event must not be interpreted as proof of absence. If sandbox roster retrieval fails, an error and retry are displayed; the app does not silently replace the authorized patient record with simulated records. A missing time does not prove that a patient missed care. Open **Data Quality Review** in Reports to see missing times and events recorded out of order.

### Role-specific timing review

- **Surgeon** — Patient enters the OR → procedure starts → incision → closing → procedure ends → patient leaves the OR → cleanup ends.
- **Anesthesia** — Physician ready → equipment check → anesthesia starts → induction → anesthesia ready → procedure starts → incision → closing → procedure ends → breathing tube or airway device removed → anesthesia ends.
- **Nurse and charge nurse** — Patient leaves the OR → arrives in PACU → meets discharge criteria → leaves PACU.
- **Recovery and billing staff** — Check chart verification, anesthesia readiness and applicable Phase II milestones.

The PACU review flags two intervals. It flags **less than 30 minutes** from arrival to meeting discharge criteria when the times are in order. It also flags **more than 30 minutes** from meeting those criteria to leaving PACU. These are simulated review rules, not clinical standards; flags require source-chart review.

### Report calculations

| Measure | How to interpret it |
| --- | --- |
| Actual OR time | From the patient entering the room to leaving it. The surgeon may be present for only part of that time. |
| Expected OR time | A simulated estimate of 100–150 minutes. The app does not read a live hospital schedule. |
| OR time difference | Actual time minus expected time. Calculated only when both values are available. |
| OR turnover | From one patient leaving to the next entering the same room on the same day. The adjustable target starts at 30 minutes. Check planned breaks and cleaning needs before assigning a cause. |
| Pre-op preparation | From pre-op arrival to completion of preparation. The next interval ends at OR arrival. The exact time the patient left pre-op may be unknown. |
| PACU stay | From arrival to departure. Events spanning midnight count on their respective dates. |

Missing or invalid intervals stay out of averages. They do not count as zero. Cases with no operation date cannot appear on a daily list. Overlapping or incomplete cases can prevent a turnover calculation.

## 5. Responsible development — privacy, storage and limitations

The educational demonstration uses synthetic patient and physician data from SMART Health IT R4 with simulated surgical event times and staff assignments. It is hosted on GitHub Pages, has no database of its own, requires SMART authorization, requests read/search permissions only, and never writes changes back to the FHIR server. The separate public sample requests do not carry the authorized user's token.

### Where data is stored

| Information | Where it goes |
| --- | --- |
| Original records | Stay on the sandbox or authorized EHR server. Staff must correct source records in the EHR. |
| Chart previews, simulated times, staff assignments, edits and delay notes | Stay in page memory. Reloading or ending the session clears unsaved work. The app can generate practice cases again. |
| Role, work date, sign-in state and tokens | Stay in the browser tab’s session storage. **End session** clears local session storage. The EHR may still have an active session or token. |
| Excel and CSV downloads | Stay in Downloads or the folder you choose. Delete the files and any synced copies when you no longer need them. |

The daily billing report includes one row per accessible case, even if a time is missing. The app does not email the file, assign billing codes, approve claims or submit bills.

The public client ID is safe to include in application configuration; no client secret or password is embedded in the browser code. The SMART SDK holds its session in the browser, not in the repository, and the application does not output token values in its UI or report exports. Keep access tokens, authorization codes, passwords, client secrets and real patient information out of GitHub, logs, screenshots, exported reports and submitted recordings. Hide the browser address bar during authorization so transient callback parameters are not recorded. Browser backups, caches and server logs may keep information under separate policies.

PeriopPulse is designed for healthcare staff. The published sandbox demonstration is not approved for production or clinical use. It cannot validate the accuracy of real source records, certify billing accuracy, replace an EHR, or automatically establish compliance. Simulated thresholds and workflow assumptions require hospital-specific review and validation before any real-world implementation.

## 6. Kill the Clipboard (optional)

**Requirement 6: Not applicable.** PeriopPulse is a staff-facing application, not a patient-facing record-sharing application. It does not provide an IPS, SMART Health Link or QR sharing workflow.

## Run the app locally

Clone the repository and run this command from its main folder with Python 3 installed.

~~~sh
python3 -m http.server 8000
~~~

Open [the local launch page](http://localhost:8000/launch.html). Sign-in and sample data need internet access. For local sign-in, register the matching local callback URL with the SMART server. For a quick demo, use the [published app](https://jj1323.github.io/smart-app-alt/launch.html).

GitHub Pages serves the files at the root of the `main` branch. [Check the deployment](https://jj1323.github.io/smart-app-alt/health.html).

### Where to find the code

| File | What it does |
| --- | --- |
| [launch.html](launch.html) | Starts sign-in with the selected role and date. |
| [smart-config.js](smart-config.js) | Builds the requested SMART scopes and checks granted access. |
| [index.html](index.html) | Handles the return from sign-in, reads records and builds reports. |
| [sandbox-training.js](sandbox-training.js) | Loads public samples and creates simulated cases. |
| [billing-areas.js](billing-areas.js) | Checks documentation for each billing area. |
| [styles.css](styles.css) | Controls the layout, colors and charts. |
| [timing-scenarios.test.cjs](timing-scenarios.test.cjs) | Tests all December demo days, role-specific timestamp checks, status filters and checkpoint badges. Run with `node --test timing-scenarios.test.cjs`. |
| [dashboard.test.cjs](dashboard.test.cjs) | Tests an older interface. Some controls and reports have changed since these tests were written. |

## References (APA 7th edition)

Bradley, A. R., Barbosa, A., Younk, L., Rocha, N., & Nichol, P. F. (2026). The limits of humans in data gathering: Documentation error rates in the electronic health record in the operating room. *Journal of Medical Systems, 50*(1), Article 17. https://doi.org/10.1007/s10916-026-02346-9

Centers for Medicare & Medicaid Services. (n.d.). *Medicare claims processing manual: Chapter 12—Physicians/nonphysician practitioners* (Publication 100-04, §§ 40, 50). Retrieved December 24, 2026, from https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c12.pdf

Freundlich, R. E., Barnet, C. S., Mathis, M. R., Shanks, A. M., Tremper, K. K., & Kheterpal, S. (2013). A randomized trial of automated electronic alerts demonstrating improved reimbursable anesthesia time documentation. *Journal of Clinical Anesthesia, 25*(2), 110–114. https://doi.org/10.1016/j.jclinane.2012.06.020

Stone, A. B., Dangerfield, S., Preiss, D. A., & Urman, R. D. (2021). Costs of inaccurate anesthesia start time documentation within a health system. *A&A Practice, 15*(2), Article e01404. https://doi.org/10.1213/XAA.0000000000001404

Tollinche, L. E., Shi, R., Hannum, M., McCormick, P., Thorne, A., Tan, K. S., Yang, G., Mehta, M., & Yeoh, C. (2020). The impact of real-time clinical alerts on the compliance of anesthesia documentation: A retrospective observational study. *Computer Methods and Programs in Biomedicine, 191*, Article 105399. https://doi.org/10.1016/j.cmpb.2020.105399

Warren, M. H., Mehta, S., Glowka, L., Goncalves, O., Gutman, E., & Schonberger, R. B. (2024). Improving anesthesia start time documentation through a departmental education initiative at Yale New Haven Hospital, New Haven, United States. *Cureus, 16*(2), Article e54351. https://doi.org/10.7759/cureus.54351
