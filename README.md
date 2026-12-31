# PeriopPulse

**[Launch the app](https://jj1323.github.io/smart-app-alt/launch.html)** · **[GitHub repository](https://github.com/JJ1323/smart-app-alt)**

## Launch instructions

PeriopPulse uses the **SMART Health IT R4 sandbox** with synthetic data. SMART authorization is required before any dashboard, chart or report opens. No hospital credentials or manual configuration are needed; enable JavaScript and browser session storage.

1. Open [launch.html](https://jj1323.github.io/smart-app-alt/launch.html).
2. Select **Nurse**, set **Work date** to **December 5, 2026**, and click **Continue to SMART sign-in →**.
3. Choose a demo practitioner (e.g., Aaron Hale) and click **Login**.
4. Select a synthetic patient on the sandbox **Select Patient** screen (e.g., Geoffrey Abbott, if listed), then click **Approve**. This provides the authorized patient context, not the simulated workday assignment.
5. On PeriopPulse's **Staff sign-in** screen, confirm the work date, choose **Nurse Sarah Bennett · Charge RN**, and click **Continue to Nurse dashboard**.

**Confirm it works:** The **Charge nurse census** should display up to 12 cases and a **SMART authorization active** summary with resource counts. Set **Show → Missing times** (two cases on the full December 5 roster), then select **Open chart**. The missing PACU discharge criteria time displays **Not documented — time missing**. To test the export, return to the dashboard, select **Reports → Daily Reports & Billing → Export daily billing Excel**.

Launch, filter, chart review and Excel download initiation were tested successfully on December 30, 2026. Sandbox names and authorized resource counts may vary.

Use the PeriopPulse logo or **Switch role / date** to change roles. Individual staff see **My patients** by default and can select **All unit patients**. Synthetic cases are available for December 2026. Choose **End session** when finished; if access fails or expires, use **Retry sandbox** or **Restart SMART sign-in** when offered.

## 1. Working app and clear purpose

PeriopPulse helps surgeons, anesthesia providers, nurses, charge nurses, perioperative managers and patient services coordinators identify incomplete or out-of-order event times, review OR logistics and prepare morning billing reports.

The original starter displayed a patient record. PeriopPulse adds:

- Role-specific dashboards, automatic simulated staff assignments, searchable daily census and case-level documentation checks.
- Pre-Op, Anesthesia, Intra-Op, PACU and Phase II event timelines.
- Hourly patient flow charts, expected versus actual OR time, surgeon time and room turnover.
- Separate departmental CSV reports and a consolidated daily Excel billing report (one row per accessible case, including incomplete cases) with documented transportation request, arrival and transporter fields.

**Why it matters:** In one study of 202 surgical cases, OR nursing timestamps had a 17.01% error rate (Bradley et al., 2026). Medicare anesthesia reimbursement uses documented time (CMS, n.d.); one study estimated $703,522 in lost billable revenue over 30 months (Stone et al., 2021), and another identified reduced estimated underbilling after education (Warren et al., 2024). Studies also found improvements with electronic documentation alerts (Freundlich et al., 2013; Tollinche et al., 2020). These findings are study-specific, not guaranteed savings or surgeon-specific error rates. Surgeon professional fees are generally procedure-based; surgical timestamps still matter for facility logistics and applicable charges.

## 2. FHIR data retrieval and use

### Authorized SMART requests

| Resource | Example request | Use in PeriopPulse |
| --- | --- | --- |
| Patient | `GET Patient/{id}` | Verifies the authorized patient context. |
| Procedure | `GET Procedure?subject=Patient/{id}&_count=100` | Returned resource count; procedure event-time mapping. |
| Observation | `GET Observation?subject=Patient/{id}&_count=100` | Returned resource count; observation event-time mapping. |
| Encounter | `GET Encounter?subject=Patient/{id}&_count=100` | Returned resource count; visit, location and participant context where available. |
| Practitioner | `GET Practitioner/{id}` | Reads available authorized clinician identity. |
| PractitionerRole | `GET PractitionerRole/{id}` | Reads the role resource if referenced by the SMART user. |

In [index.html](index.html), `openAuthorizedWorkspace()` checks the token and reads the authorized Patient using `client.patient.read()`. `collectAuthorizedFhirSummary()` retrieves and displays actual Procedure, Observation and Encounter counts. `readProvider()` uses `client.user.read()` for available clinician identity.

`search()` searches using both `subject=Patient/{id}` and `patient={id}`, follows pagination, validates patient references and removes duplicates. Procedure and Observation times are mapped by `eventFromResource()` using their performed/effective dates and periods; Encounter data provides visit and room context. The authorized patient's full chart is not displayed in the simulation.

### Simulated census

[sandbox-training.js](sandbox-training.js) retrieves synthetic patients and physicians separately from the public SMART Health IT sample endpoint, without passing the SMART token:

~~~text
GET https://r4.smarthealthit.org/Patient?_count=250&_elements=id,name,gender,birthDate,deceased,active
GET https://r4.smarthealthit.org/Practitioner?_sort=given&_count=100&_elements=id,name,active,qualification
~~~

`buildTrainingCases()` generates FHIR-formatted Procedure, Observation and Encounter resources with simulated event times, room details and staff assignments linked to each synthetic patient. These populate the charts, timing checks and reports for up to 372 cases across December 2026. This training census is separate from authorized clinical records and does not demonstrate population-wide SMART access.

## 3. SMART workflow and settings

| Setting | Actual configuration |
| --- | --- |
| Launch type | Standalone SMART on FHIR R4 |
| Sandbox | SMART Health IT R4 simulator |
| Client ID | `perioppulse-sandbox` |
| Redirect URI | `https://jj1323.github.io/smart-app-alt/index.html` |
| SMART library | `fhirclient@3.0.1` |

**FHIR server base URL (iss):**

~~~text
https://launch.smarthealthit.org/v/r4/sim/WzIsIiIsIiIsIkFVVE8iLDAsMCwwLCIiLCIiLCIiLCIiLCIiLCIiLCIiLDAsMSwiIl0/fhir
~~~

### Authorization flow

1. [launch.html](launch.html) calls `FHIR.oauth2.authorize()` with the issuer, client ID, scopes and redirect URI. The SMART library discovers the server's authorization configuration and starts sign-in.
2. The reviewer selects a demo practitioner and synthetic patient and approves access. The server redirects to the registered callback with an authorization code and state.
3. In [index.html](index.html), `FHIR.oauth2.ready()` validates the response and the SDK exchanges the code for an access token using PKCE. The deployed sandbox launch was verified to request the S256 challenge method.
4. The app checks token presence and expiration, then verifies the patient context. The authorized FHIR client sends the token in request headers. Simulated staff selection does not alter SMART permissions.

The client ID identifies PeriopPulse; no client secret is included. The redirect URI must match the registered configuration.

### Requested scopes

[smart-config.js](smart-config.js) builds the scope list using `sandboxScopes(true)`.

| Scope | Purpose |
| --- | --- |
| `launch/patient` | Authorized patient context |
| `launch/encounter` | Visit context, when supplied |
| `openid` | Signed-in user identity |
| `fhirUser` | User's FHIR identity reference |
| `patient/Patient.rs` | Read/search patient details |
| `patient/Procedure.rs` | Read/search procedures |
| `patient/Observation.rs` | Read/search observations |
| `patient/Encounter.rs` | Read/search visits and locations |
| `user/Practitioner.rs` | Read/search clinician records |
| `user/PractitionerRole.rs` | Read/search clinician roles |

No write, wildcard or offline permissions are requested. The server controls granted access; a request may be denied or return only partial information.

## 4. Accurate and understandable information

| Display | Meaning |
| --- | --- |
| 🟢 Compliant | Required times for the selected review are present and ordered. |
| 🟡 Needs attention / Missing times | Missing, incomplete or ambiguous times, or an interval needing review. |
| 🔴 Out of order | Recorded timestamps conflict with expected chronology. |
| Not documented / Not recorded / — | No usable value was found. |
| Unavailable / one search failed | The request failed or returned potentially incomplete results. |

A zero count means no matching records were returned by completed searches; missing data does not establish that care was omitted. If one search fails, the count is labeled partial; if both fail, it is unavailable. Sandbox loading failures display an error and recovery option.

The PACU review flags arrival-to-discharge-criteria intervals under 30 minutes and discharge-criteria-to-PACU-end intervals over 30 minutes. These are prototype review rules, not clinical standards. Always verify flags against the source record.

Actual OR time is room entry to exit; expected time is a simulated estimate (100–150 minutes). Turnover is the gap between cases in the same room and day. Missing or invalid intervals are excluded from averages, not treated as zero. Reports include incomplete cases and use the browser's local time zone and 24-hour clock.

## 5. Responsible development

The published prototype uses only synthetic sandbox demographics and simulated event data. It requires SMART authorization, requests read/search access, and never writes back to the FHIR server.

### Where data is stored

| Data | Storage |
| --- | --- |
| Source FHIR records | FHIR server |
| Simulated cases, edits and notes | Page memory; unsaved changes clear on reload or session end |
| Role, work date and SMART sign-in state | Browser session storage; **End session** clears local session data, not necessarily the server token |
| Excel/CSV reports | Local downloads; no automatic transmission |

No passwords, client secrets or access tokens are embedded in the repository. The SDK manages the session; PeriopPulse does not display token values or include them in exports. Keep tokens, authorization codes, passwords and patient information out of GitHub, logs, screenshots and submitted recordings. Use synthetic data only.

The app has no database and does not make clinical decisions, assign billing codes, approve claims or submit bills. It is not approved for clinical or production use; its timing rules and workflows require validation before real-world implementation.

## 6. Kill the Clipboard (optional)

**Requirement 6: Not applicable.** PeriopPulse is staff-facing and does not include patient-facing record sharing.

## Source code and local setup

- [launch.html](launch.html), [smart-config.js](smart-config.js): SMART configuration and authorization.
- [index.html](index.html): Callback, FHIR requests, dashboards, checks and reports.
- [sandbox-training.js](sandbox-training.js): Synthetic census and event generation.
- [billing-areas.js](billing-areas.js), [styles.css](styles.css): Billing checks and interface.
- [timing-scenarios.test.cjs](timing-scenarios.test.cjs): Scenario tests; run `node --test timing-scenarios.test.cjs`. [dashboard.test.cjs](dashboard.test.cjs) tests an older UI.

To run locally, clone the repository and run `python3 -m http.server 8000` from its root. Open `http://localhost:8000/launch.html`; SMART authentication requires a matching registered local redirect. The [published app](https://jj1323.github.io/smart-app-alt/launch.html) is recommended for reviewers. [Deployment check](https://jj1323.github.io/smart-app-alt/health.html).

## References (APA 7th edition)

Bradley, A. R., Barbosa, A., Younk, L., Rocha, N., & Nichol, P. F. (2026). The limits of humans in data gathering: Documentation error rates in the electronic health record in the operating room. *Journal of Medical Systems, 50*(1), Article 17. https://doi.org/10.1007/s10916-026-02346-9

Centers for Medicare & Medicaid Services. (n.d.). *Medicare claims processing manual: Chapter 12—Physicians/nonphysician practitioners* (Publication 100-04, §§ 40, 50). Retrieved December 24, 2026, from https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c12.pdf

Freundlich, R. E., Barnet, C. S., Mathis, M. R., Shanks, A. M., Tremper, K. K., & Kheterpal, S. (2013). A randomized trial of automated electronic alerts demonstrating improved reimbursable anesthesia time documentation. *Journal of Clinical Anesthesia, 25*(2), 110–114. https://doi.org/10.1016/j.jclinane.2012.06.020

Stone, A. B., Dangerfield, S., Preiss, D. A., & Urman, R. D. (2021). Costs of inaccurate anesthesia start time documentation within a health system. *A&A Practice, 15*(2), Article e01404. https://doi.org/10.1213/XAA.0000000000001404

Tollinche, L. E., Shi, R., Hannum, M., McCormick, P., Thorne, A., Tan, K. S., Yang, G., Mehta, M., & Yeoh, C. (2020). The impact of real-time clinical alerts on the compliance of anesthesia documentation: A retrospective observational study. *Computer Methods and Programs in Biomedicine, 191*, Article 105399. https://doi.org/10.1016/j.cmpb.2020.105399

Warren, M. H., Mehta, S., Glowka, L., Goncalves, O., Gutman, E., & Schonberger, R. B. (2024). Improving anesthesia start time documentation through a departmental education initiative at Yale New Haven Hospital, New Haven, United States. *Cureus, 16*(2), Article e54351. https://doi.org/10.7759/cureus.54351
