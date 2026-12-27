# PeriopPulse

**[Launch PeriopPulse](https://jj1323.github.io/smart-app-alt/launch.html)** · [View the source code](https://github.com/JJ1323/smart-app-alt)

PeriopPulse supports perioperative documentation accuracy, operating room logistics, and overnight billing reporting. It consolidates event times across Pre-Op, Anesthesia, Intra-Op, PACU and Phase II, flags missing or out-of-order documentation, and generates daily operational and billing reports.

> **Use sample data only.** This is an educational prototype. Keep real patient information and hospital passwords out of the sandbox demonstration. Do not use it to make clinical decisions or evaluate staff.

## Why PeriopPulse is needed

Accurate perioperative event times support billing reconciliation, reliable clinical records, OR and PACU logistics and performance measurement, and revenue integrity. An event can occur as intended but still be documented late, incorrectly or not at all.

- **Documentation accuracy:** A 2026 observational study of nursing EHR timestamps across 202 surgical cases found a 17.01% overall error rate and delayed documentation for 51.40% of events (Bradley et al., 2026). These findings describe OR nursing documentation of surgical events, not a national surgeon-specific noncompliance rate.
- **Financial impact:** Medicare anesthesia reimbursement incorporates documented time, generally one time unit per 15 minutes (Centers for Medicare & Medicaid Services, n.d., § 50). In a review of 282,432 cases, 25.6% had an anesthesia start time recorded after the in-room time; researchers estimated $703,522 in lost billable revenue over 30 months (Stone et al., 2021). At Yale New Haven Hospital, a quality improvement initiative using monthly education was associated with a decrease in estimated monthly underbilling from $52,302 to $29,300 (Warren et al., 2024). These figures are study-specific estimates, not audited losses or guaranteed savings; the affected revenue may belong to a hospital or anesthesia practice, depending on billing arrangements.
- **Evidence for timely alerts:** A randomized trial found that anesthesia start-time documentation met the study's criteria in 87% of cases in the electronic-alert group versus 41% in the control group (Freundlich et al., 2013). In a separate study at a cancer center, on-time documentation of the immediate preoperative assessment increased from 76% to 88% after an automated alert was introduced (Tollinche et al., 2020).

In contrast to time-based anesthesia professional reimbursement, surgeon professional fees are generally procedure-based (Centers for Medicare & Medicaid Services, n.d., §§ 40, 50). Incorrect surgical and PACU times can nevertheless affect operating room logistics, facility charging where time-based charges apply, efficiency reporting, chart reconciliation and billing workflows. PeriopPulse brings missing, incomplete and out-of-sequence events to the attention of the responsible team and supports documentation review before the daily billing report is prepared. It is designed to support documentation quality, not to determine that care was omitted, establish misconduct or guarantee reimbursement. A clinical pilot and financial evaluation would be needed to demonstrate its actual impact.

## Try the app

**SMART authorization is required before any dashboard, patient chart or report opens.** Sign in using the SMART Health IT R4 sandbox and approve the requested access.

### Sign in and find a case

1. Open the [launch page](https://jj1323.github.io/smart-app-alt/launch.html) in a browser with JavaScript and session storage enabled.
2. Choose **Nurse** and set **Work date** to **December 5, 2026**. This date includes compliant, missing-time, out-of-order, and PACU interval review examples in the same simulated census.
3. Select **Continue to SMART sign-in →**. Choose a demo practitioner and select **Login**, then **Approve**. If the SMART sandbox separately prompts for patient context, follow that sandbox step only. On return, the separate **Staff sign-in** screen opens. Choose the staff member and select **Continue to Nurse dashboard** (or the corresponding surgeon/anesthesia dashboard button). Staff selection simulates the workday assignment and does not change the SMART authorization identity or permissions; patients are automatically assigned. Individual nurses, surgeons and anesthesia providers open **My patients** by default for their selected work date. You don’t need a hospital account or a real password.
4. Use the PeriopPulse logo to return to workspace selection, choose **Nurse → Nurse Sarah Bennett · Charge RN**, select **Continue to Nurse dashboard**, then select **Charge nurse status board** and leave **Show** set to **All patients**. A full 12-case day includes green **Compliant**, yellow **Missing times**, red **Out of order**, and separate PACU interval warnings.
5. Use **Show → Compliant**, **Missing times**, or **Out of order** to isolate each group, then select **Open chart** to see the corresponding checkpoint and explanation. For a discharge delay, compare the time the patient met discharge criteria with the time they left PACU.
6. Return home using the PeriopPulse logo, choose **Surgeon** or **Anesthesia**, select a staff member, keep the same work date, continue to the dashboard and open **All unit patients**. The same simulated cases demonstrate missing closing/anesthesia start times and chronology conflicts, alongside fully compliant cases. A single provider’s assigned subset may have fewer examples.

### Explore the dashboard and reports

1. Return to the dashboard. Open **Reports → Daily Reports & Billing**. Check the date under **Overnight billing handoff** and select **Export daily billing Excel**. The file includes cases with incomplete records. Verify the transportation request placed time, arrival time and transporter name columns.
2. On the dashboard, the **SMART authorization active** summary shows counts from authorized Procedure, Observation and Encounter requests for the sample patient context. The selected simulated staff member is shown in the assigned-patient dashboard; the SMART sandbox authorization is a separate step and does not determine the simulated staff name. Unavailable or partial results are labeled. The staff census is a separate simulation; a full SMART patient history is not part of this demo workflow.
3. Select the PeriopPulse logo to change your role, staff member or work date. The app assigns patients automatically.
4. Select **End session** when you finish. You’ll need to sign in again to reopen the workspace.

The simulated census contains up to 372 sample patients and up to 12 cases per day in December 2026. Authorized patient-specific requests are limited to the patient provided by SMART authorization; the dashboard summary does not display that patient's full history. If the simulation has no cases on the chosen date, select another December date.

## 1. Users and application features

The starter app displayed a patient record. PeriopPulse adds a daily patient list, staff assignments, timing checks and reports. Use **Find patient** to search by name or ID, or **Show** to narrow the list.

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

## 2. FHIR data retrieval and use

### Authorized FHIR connection summary

After approval, PeriopPulse uses the authorized patient ID to retrieve the following resources. Requests use placeholders for patient and clinician IDs.

| Resource | What it tells the app | Example request |
| --- | --- | --- |
| Patient | Name, birth date and medical record number, when available | `GET Patient/{patientId}` |
| Procedure | What procedure took place and when | `GET Procedure?subject=Patient/{patientId}&_count=100` |
| Observation | A recorded measurement or event and its time | `GET Observation?subject=Patient/{patientId}&_count=100` |
| Encounter | Visit dates, rooms and care team members | `GET Encounter?subject=Patient/{patientId}&_count=100` |
| Practitioner | The clinician’s identity | `GET Practitioner/{practitionerId}` |
| PractitionerRole | Clinician role identity, if referenced by the authorized user | `GET PractitionerRole/{roleId}` (when returned as the user context) |

In [index.html](index.html), `openAuthorizedWorkspace()` verifies access using `client.patient.read()` before the demo opens. `collectAuthorizedFhirSummary()` uses that patient context for actual authorized Procedure, Observation and Encounter requests and uses `readProvider()` to retrieve the signed-in clinician via `client.user.read()` when available. The dashboard shows authorized sample-record counts and the selected simulated staff member. The separate Staff sign-in screen selects a simulated staff member; it does not display the SMART sign-in name or treat simulated assignments as the authenticated clinician’s real assignments.

The `search()` function tries both `subject=Patient/{id}` and `patient={id}`. It reads each page of results, checks that each record belongs to the selected patient and removes duplicates by resource type and ID.

The `eventFromResource()` function looks for procedure times and observation times. It marks incomplete time ranges. The simulation uses locally generated FHIR-formatted event resources for the timing checks; the authorized summary does not represent these simulated times as actual patient records.

### The simulated workspace

[sandbox-training.js](sandbox-training.js) gets sample patients and doctors from the public SMART Health IT R4 server. It sends these requests without the access token used for authorized FHIR requests.

~~~text
GET https://r4.smarthealthit.org/Patient?_count=250&_elements=id,name,gender,birthDate,deceased,active
GET https://r4.smarthealthit.org/Practitioner?_sort=given&_count=100&_elements=id,name,active,qualification
~~~

The app creates practice surgery times, estimated OR durations, nurse names and staff assignments in the browser. It keeps those details separate from the authorized patient’s records. The simulation is not evidence of broader authorized patient access.

## 3. SMART launch, authorization and settings

PeriopPulse uses a standalone SMART launch.

1. **Find the sign-in service.** [launch.html](launch.html) calls `FHIR.oauth2.authorize()`. It passes the configured issuer, client ID, scopes and redirect URI. The SMART client library uses the server’s configuration to find where to send sign-in and token requests.
2. **Approve access.** The sandbox checks the demo user’s identity and asks for permission to share records. The workspace you chose controls the simulation. The server decides which records you can access.
3. **Return to PeriopPulse.** The sandbox sends the browser back with a short-lived authorization code and OAuth `state`. The library matches the response to the launch request.
4. **Exchange the code.** In [index.html](index.html), `initializeSmartLaunch()` calls `FHIR.oauth2.ready()`. The library exchanges the code for an access token. It uses that token to make requests on the user’s behalf.
5. **Read the patient record.** PeriopPulse checks for an active token and reads the selected sandbox patient before opening the simulation. The dashboard’s **SMART authorization active** summary shows the returned resource counts. The separate Staff sign-in screen requires a staff member selection before the dashboard opens. If you decline access or the session expires, sign in again.

### Sandbox settings

| Setting | What the app uses |
| --- | --- |
| Starting page | [Launch PeriopPulse](https://jj1323.github.io/smart-app-alt/launch.html) |
| FHIR server | SMART Health IT R4, [configured issuer in launch.html](https://github.com/JJ1323/smart-app-alt/blob/main/launch.html). |
| Public client ID | `perioppulse-sandbox` |
| Redirect URI | `https://jj1323.github.io/smart-app-alt/index.html` |
| Client library | `fhirclient@3.0.1`, loaded from jsDelivr. The browser app has no built-in client secret. |

PeriopPulse uses the SMART library's default PKCE behavior; the SDK sends a challenge and matching verifier when supported. The app checks token presence and expiration before allowing access. It does not display or log token values.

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

The sandbox requests no write, wildcard or offline permissions.

## 4. Documentation checks and reporting accuracy

### Chart review status

The December simulation rotates scenarios within each 12-case day rather than applying the same error to the entire day. The statuses are calculated from the simulated timestamps, not assigned to patients as fixed labels. Individual required checkpoints display **Recorded**, **Missing time**, or **Out of order**. The chart summary and census reflect the selected role’s timing checks; correction is for training only and does not write to the EHR.

| Status | What to check |
| --- | --- |
| Green · Compliant | The required times for this review are present and in order. |
| Yellow · Needs attention | A time is missing or incomplete, or an interval needs review. |
| Red · Out of order | An event appears to have happened before an earlier step. |
| Not documented, not recorded or — | The app could not find a usable value. |
| Unavailable or one search failed | A request failed. The results may be incomplete. |

An empty search means the server returned no matching records. A missing time does not prove that a patient missed care. Open **Data Quality Review** in Reports to see missing times and events recorded out of order.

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

## 5. Privacy, storage and limits

The educational sandbox demonstration is hosted on GitHub Pages and has no database of its own. It reads records and never writes changes back to the FHIR server.

| Information | Where it goes |
| --- | --- |
| Original records | Stay on the sandbox or authorized EHR server. Staff must correct source records in the EHR. |
| Chart previews, simulated times, staff assignments, edits and delay notes | Stay in page memory. Reloading or ending the session clears unsaved work. The app can generate practice cases again. |
| Role, work date, sign-in state and tokens | Stay in the browser tab’s session storage. **End session** clears local session storage. The EHR may still have an active session or token. |
| Excel and CSV downloads | Stay in Downloads or the folder you choose. Delete the files and any synced copies when you no longer need them. |

The daily billing report includes one row per accessible case, even if a time is missing. The app does not email the file, assign billing codes, approve claims or submit bills.

Keep passwords, tokens, client secrets and real patient details out of source code, logs, screenshots and recordings. Hide the browser address bar during sign-in. Browser backups, caches and server logs may keep information under separate policies.

PeriopPulse is designed for healthcare staff. The published sandbox demonstration uses synthetic data and is not approved for production or clinical use.

## 6. Kill the Clipboard (optional)

**Requirement 6: Not applicable.** PeriopPulse is staff-facing, not a patient-facing record-sharing application. It reduces repetitive staff data entry through FHIR retrieval and report exports.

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

See the [demo outline](docs/credential-demo.md) for the recorded walkthrough.

## References (APA 7th edition)

Bradley, A. R., Barbosa, A., Younk, L., Rocha, N., & Nichol, P. F. (2026). The limits of humans in data gathering: Documentation error rates in the electronic health record in the operating room. *Journal of Medical Systems, 50*(1), Article 17. https://doi.org/10.1007/s10916-026-02346-9

Centers for Medicare & Medicaid Services. (n.d.). *Medicare claims processing manual: Chapter 12—Physicians/nonphysician practitioners* (Publication 100-04, §§ 40, 50). Retrieved December 24, 2026, from https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c12.pdf

Freundlich, R. E., Barnet, C. S., Mathis, M. R., Shanks, A. M., Tremper, K. K., & Kheterpal, S. (2013). A randomized trial of automated electronic alerts demonstrating improved reimbursable anesthesia time documentation. *Journal of Clinical Anesthesia, 25*(2), 110–114. https://doi.org/10.1016/j.jclinane.2012.06.020

Stone, A. B., Dangerfield, S., Preiss, D. A., & Urman, R. D. (2021). Costs of inaccurate anesthesia start time documentation within a health system. *A&A Practice, 15*(2), Article e01404. https://doi.org/10.1213/XAA.0000000000001404

Tollinche, L. E., Shi, R., Hannum, M., McCormick, P., Thorne, A., Tan, K. S., Yang, G., Mehta, M., & Yeoh, C. (2020). The impact of real-time clinical alerts on the compliance of anesthesia documentation: A retrospective observational study. *Computer Methods and Programs in Biomedicine, 191*, Article 105399. https://doi.org/10.1016/j.cmpb.2020.105399

Warren, M. H., Mehta, S., Glowka, L., Goncalves, O., Gutman, E., & Schonberger, R. B. (2024). Improving anesthesia start time documentation through a departmental education initiative at Yale New Haven Hospital, New Haven, United States. *Cureus, 16*(2), Article e54351. https://doi.org/10.7759/cureus.54351
