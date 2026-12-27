# PeriopPulse — HL7 recording guide

**Target runtime: 8:50.** Show the application first, then the code. You only need to switch OBS scenes once. The presentation covers requirements 1–5, in a natural demonstration order rather than rubric order. Rehearse with a stopwatch and allow the remaining 70 seconds for loading.

- [Open the application](https://jj1323.github.io/smart-app-alt/launch.html)
- [Open the GitHub repository](https://github.com/jj1323/smart-app-alt)
- [README](../README.md)

## Before recording

- **OBS scene 1 — Application:** Capture the browser window with the deployed launch page.
- **OBS scene 2 — Code:** Capture a separate browser window with the GitHub links below opened in order. Zoom in until the code is readable.
- Keep this script beside you, not on the captured screen. Hide address bars, private tabs, notifications, browser storage and developer tools.
- Use the SMART synthetic sandbox only. Do not display passwords, authorization codes, actual access tokens or real patient information.

# Scene 1 — Application demonstration (0:00–4:15)

Stay on the application screen for this entire section.

## 0:00–0:40 | Introduce PeriopPulse

**Show:** Application launch page.

**Say:**

> My name is Jennifer Johnston, and I developed PeriopPulse, a SMART on FHIR perioperative documentation review application.
>
> It is designed for surgeons, anesthesia clinicians, nurses, charge nurses and patient services coordinators. Missing, incorrect or out-of-order surgical event times can affect billing accuracy and OR logistics, including room utilization, turnover and patient flow.
>
> I expanded the starter patient-record application into a daily staff-centered census, event-time validation, operational visualizations and billing reports.

## 0:40–1:45 | Sign in and open the provider dashboard

**Show:** Choose Surgeon or Anesthesia → December 5, 2026 → Continue to SMART sign-in → choose a demo practitioner → Login → Approve. If the sandbox separately prompts for patient context, follow that sandbox step only. On return, select the simulated provider and open their dashboard. Patients are assigned automatically.

**Say:**

> I begin by selecting a staff role and work date. SMART sign-in and approval are required. The sandbox identifies the practitioner and supplies the authorized patient context separately from the simulated operational census. Once authorization succeeds, I select the simulated provider. Their assigned patients are already populated, and they can also review the unit census.

## 1:45–2:25 | Show authorized FHIR information

**Show:** Dashboard → View SMART chart. Point to the patient returned by the authorization context, the resource counts and SMART chart history. If available, open a returned Procedure or Observation.

**Say:**

> This is the authorized SMART chart. The application retrieves patient information and related procedures, observations, encounters and available clinician identity. The counts show resources returned before role filtering. The sandbox might not contain specific surgical timestamps, so unavailable information is not presented as proof an event did not occur. This chart is separate from the simulated daily census.

## 2:25–4:15 | Demonstrate documentation review and operational reports

**Show in order:**

1. Return to the simulated workspace using Reports → Show simulated reports or the available return-to-simulation control.
2. Use the PeriopPulse logo to select Nurse and December 5, 2026; open Charge nurse status board → All patients. Point out green, yellow and red statuses. Open one flagged chart.
3. Reports → PACU → PACU case details → Needs review.
4. Reports → OR Efficiency → Expected vs actual OR time and turnover, if time permits.
5. Reports → Daily Reports & Billing → Export daily billing Excel. Point to the report without opening a sensitive file.

**Say:**

> This is the simulated operational census. Patient and practitioner demographics come from public synthetic FHIR samples, while surgical times, room assignments and demonstration errors are constructed locally.
>
> Green means the required documentation checks passed. Yellow indicates missing or unusable times or an interval warning, and red indicates an out-of-order event. Opening a chart identifies the exact timestamp needing review. A documentation flag does not establish that care did not occur.
>
> The PACU case report shows recovery milestones, chart verification and transportation. It highlights missing or out-of-order times, plus simulated interval warnings. The 30-minute review thresholds are not clinical standards. The OR efficiency report compares simulated expected duration with recorded time and shows room turnover.
>
> The daily billing report includes accessible cases even if their documentation is incomplete, with departments kept separate for morning billing review. The app supports reconciliation; it does not calculate reimbursement or approve claims.

# SWITCH OBS TO SCENE 2 — Code

## Scene 2 — GitHub code walkthrough (4:15–8:50)

Stay on GitHub for the remainder of the recording. Click the highlighted links in order, and narrate only the points next to each link.

## 4:15–5:10 | Launch type, issuer, client ID, redirect URI and starting authorization

**Show:** [launch.html — highlighted lines 67–89](https://github.com/jj1323/smart-app-alt/blob/main/launch.html#L67-L89)

**Say:**

> PeriopPulse uses standalone SMART launch. Here the application supplies the SMART Health IT R4 FHIR base URL, or iss. The fhirclient JavaScript library version 3.0.1 discovers the server's SMART authorization and token endpoints.
>
> The public client ID is perioppulse-sandbox. It identifies the application, not the user, and is not a password, client secret or access token.
>
> The redirect URI resolves to https://jj1323.github.io/smart-app-alt/index.html. It must match the callback expected by the authorization server.
>
> FHIR.oauth2.authorize starts the authorization flow and redirects the browser to the server for login and approval.

## 5:10–5:55 | Requested SMART scopes

**Show:** [smart-config.js — highlighted lines 40–61](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L40-L61)

**Say:**

> This function builds the requested scopes. Launch/patient requests patient context; launch/encounter requests visit context if supported. Openid requests user identity and fhirUser identifies the corresponding FHIR user.
>
> Patient read and search scopes cover Patient for demographics, Procedure for procedures, Observation for results and event times, and Encounter for visits and locations. User-level Practitioner and PractitionerRole scopes support clinician identity and roles.
>
> We request read and search, not write access. The server determines the actual grants, which may be narrower than requested.

## 5:55–6:45 | Completing authorization and token verification

**Show in order:**

1. [index.html — FHIR.oauth2.ready(), lines 355–359](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L355-L359)
2. [index.html — access token and authorization gate, lines 261–286](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L261-L286)
3. [index.html — authorized patient read, lines 440–450](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L440-L450)

**Say:**

> After approval, the browser returns with a short-lived authorization code and state. FHIR.oauth2.ready completes the callback. The SDK checks state, exchanges the code for an access token as needed using PKCE when supported, and returns an authorized FHIR client.
>
> My code checks token presence and expiration. It reads the sandbox patient supplied by the authorized context before allowing the simulated workspace to open. The SDK attaches the access token to authorized FHIR requests. The token itself is never displayed.

## 6:45–7:35 | FHIR retrieval and processing

**Show in order:**

1. [index.html — resources retrieved, lines 535–565](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L535-L565)
2. [index.html — patient-specific resource requests, lines 568–599](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L568-L599)
3. [index.html — clinician identity and event mapping, lines 601–615](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L601-L615)

**Say:**

> LoadRecord reads Patient, Procedure, Observation and Encounter using the authorized patient ID. ReadProvider uses client.user.read for the available clinician identity. The search function follows FHIR result pages, verifies each resource's patient reference and removes duplicates.
>
> Procedure performed timestamps and Observation effective timestamps become timeline entries. Encounter information supplies visit and location context when available. The search reports unavailable or incomplete results rather than claiming there were no events.

## 7:35–8:30 | Responsible development and limitations

**Show in order:**

1. [index.html — missing or unusable times, lines 1132–1142](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L1132-L1142)
2. [index.html — separate simulated census, lines 681–701](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L681-L701)
3. [sandbox-training.js — sample FHIR request, lines 1–12](https://github.com/jj1323/smart-app-alt/blob/main/sandbox-training.js#L1-L12)
4. [index.html — end session, lines 268–277](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L268-L277)

**Say:**

> The application flags missing and unusable records rather than assuming completeness. It uses synthetic data only. Public sample requests do not receive the SMART token, and simulated documentation is separate from authorized FHIR records.
>
> There is no embedded client secret. The SDK handles session storage; passwords and tokens are not committed or printed. End session clears local session storage, not necessarily the remote token. There is no application database, training edits stay in memory, and downloads are local.
>
> This is a prototype, not clinical production software. It does not write to the FHIR server, make clinical decisions or submit bills. Its review rules need validation with hospital stakeholders.

## 8:30–8:50 | Conclusion

**Show:** Repository README, staying on the GitHub scene.

**Say:**

> PeriopPulse demonstrates how SMART on FHIR can support billing documentation accuracy and reliable perioperative logistics. By identifying missing and inconsistent event times and organizing operational reports, it provides a foundation for future clinical workflow validation. Thank you.

Requirement 6: Not applicable. PeriopPulse is staff-facing and has no patient-facing sharing feature.

## Optional reference links (not part of the timed presentation)

- [SMART metadata discovery for the optional configured EHR path](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L63-L78). The standalone SDK handles discovery itself.
- [Optional EHR census granted-scope check](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L80-L88).
- [Chronology validation](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L897-L922).
- [PACU case review rules](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L2017-L2050).
- [Synthetic perioperative event generation](https://github.com/jj1323/smart-app-alt/blob/main/sandbox-training.js#L57-L82).

## Submission checklist

- [ ] Run the README launch steps end to end.
- [ ] Demonstrate actual SMART approval, successful authorized return and returned FHIR records; do not rely only on simulated reports.
- [ ] Show all seven SMART settings and functions in code.
- [ ] Confirm code is readable, no credentials or real patient data appear, and total recording time is less than 10 minutes.
- [ ] Check the YouTube recording signed out.
- [ ] Submit the deployed app, accessible repository, README and accessible YouTube link.
