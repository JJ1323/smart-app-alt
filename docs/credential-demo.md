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

> Hi, I'm Jennifer Johnston. I created an app called PeriopPulse.
>
> It's for surgeons, anesthesia providers, nurses, charge nurses and patient services coordinators.
>
> In the OR, times can be missing, entered incorrectly or recorded out of order. That makes it harder to track room use and prepare accurate billing reports. These errors can cost time and money.
>
> In the workflow I'm addressing, providers aren't automatically alerted when an event time is missing or incorrect. PeriopPulse brings those problems to their attention on the dashboard.
>
> I took the starter app and added dashboards, time checks, charts and reports.

## 0:40–1:45 | Sign in and open the provider dashboard

**Show:** Choose Surgeon or Anesthesia → December 5, 2026 → Continue to SMART sign-in → choose a demo practitioner → Login → Approve. If the sandbox separately prompts for patient context, follow that sandbox step only. On return, select the simulated provider and open their dashboard. Patients are assigned automatically.

**Say:**

> First, I choose my staff role and the date I want to review.
>
> I sign in through the SMART sandbox and approve access. The app requires authorization before I can continue.
>
> Now I choose a provider. Their patients are already assigned in the demo. I can also look at everyone in the unit.
>
> The sandbox provides a separate patient context for the authorized SMART chart.

## 1:45–2:25 | Show authorized FHIR information

**Show:** Dashboard → View SMART chart. Point to the patient returned by the authorization context, the resource counts and SMART chart history. If available, open a returned Procedure or Observation.

**Say:**

> Here is the authorized SMART chart. The app pulls patient information, procedures, observations, visits and available provider information.
>
> These numbers show what the server returned. Not every sandbox record has surgery times. If something is missing, the app lets me know.
>
> This is separate from the simulated daily patient list.

## 2:25–4:15 | Demonstrate documentation review and operational reports

**Show in order:**

1. Return to the simulated workspace using Reports → Show simulated reports or the available return-to-simulation control.
2. Use the PeriopPulse logo to select Nurse and December 5, 2026; open Charge nurse status board → All patients. Point out green, yellow and red statuses. Open one flagged chart.
3. Reports → PACU → PACU case details → Needs review.
4. Reports → OR Efficiency → Expected vs actual OR time and turnover, if time permits.
5. Reports → Daily Reports & Billing → Export daily billing Excel. Point to the report without opening a sensitive file.

**Say:**

> Now I'm back in the daily patient list. The patient and provider information comes from public sample FHIR records. I created the demo surgery times, room assignments and errors.
>
> Green means the required checks passed. Yellow means something needs attention. Red means times are out of order.
>
> When I open a chart, I can see exactly which time needs review. A missing time doesn't mean the care was never given.
>
> In PACU, I can review recovery times, chart completion and transportation for each case. The two 30-minute warnings are demo review rules, not medical standards.
>
> The OR report shows planned versus actual room time and turnover. The planned times are simulated.
>
> The billing report includes all accessible cases, even ones with missing times. Each department has its own report for the next morning. The app helps with billing review. It doesn't calculate payments or approve claims.

# SWITCH OBS TO SCENE 2 — Code

**Say:** “Now I'll show you the code behind the app.”

## Scene 2 — GitHub code walkthrough (4:15–8:50)

Stay on GitHub for the remainder of the recording. Click the highlighted links in order. Point to each code line while talking. You do not need to read URLs, punctuation or function syntax aloud. Say the function name or describe what it does.

## 4:15–5:10 | Launch type, issuer, client ID, redirect URI and starting authorization

**Show:** [launch.html — highlighted lines 67–89](https://github.com/jj1323/smart-app-alt/blob/main/launch.html#L67-L89)

**Say:**

> This is my launch file. I'm using a standalone SMART launch. That means I start from my app, rather than from inside an EHR.
>
> The issuer is the FHIR server address. I'm using the SMART Health IT R4 sandbox. The FHIR client library, version 3.0.1, finds the server's sign-in and token locations.
>
> The client ID identifies PeriopPulse to the SMART authorization server. It is an application identifier, not a credential that grants access. PeriopPulse is designed for healthcare staff. Access to authorized patient records requires SMART sign-in, approval and a valid access token. Unlike a client secret or access token, the client ID can be included in browser code.
>
> This is my redirect URI. It's the address the browser comes back to after approval. It points to my index page and must match the address expected by the server.
>
> The authorize function starts the sign-in process.

## 5:10–5:55 | Requested SMART scopes

**Show:** [smart-config.js — highlighted lines 40–66](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L40-L66)

**Say:**

> Scopes tell the SMART server what information PeriopPulse is asking to access.
>
> The first group helps the app identify the patient, the visit when available, and the healthcare provider who signs in.
>
> The next group lets the app request patient details, procedure records, observations and visit records. I use this information to build the patient chart and review event times.
>
> The last group lets the app request provider names and role information.
>
> The letters R and S mean read and search. The app can request information, but it cannot change the original records. The server decides which requested permissions to grant.

**Point to the labeled groups while speaking:**

- [Group 1 — Patient/visit context and signed-in user identity](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L46-L48)
- [Group 2 — Patient records and event times](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L49-L51)
- [Group 3 — Provider identity and roles](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L52-L54)
- [Read/search permission syntax](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L44-L45)

**Actual scope names for reference:**

- `launch/patient` — patient context; `launch/encounter` — visit context when supported.
- `openid` — signed-in user identity; `fhirUser` — the corresponding FHIR user record.
- `patient/Patient.rs`, `patient/Procedure.rs`, `patient/Observation.rs`, `patient/Encounter.rs` — read/search the respective patient-scoped resources.
- `user/Practitioner.rs`, `user/PractitionerRole.rs` — read/search practitioner and role records within the authorized user's access.

## 5:55–6:45 | Completing authorization and token verification

**Show in order:**

1. [index.html — FHIR.oauth2.ready(), lines 355–359](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L355-L359)
2. [index.html — access token and authorization gate, lines 261–286](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L261-L286)
3. [index.html — authorized patient read, lines 440–450](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L440-L450)

**Say:**

> Once sign-in is approved, SMART sends the browser back to my app with a temporary authorization code.
>
> The ready function uses the SMART library to check that the response belongs to this sign-in and exchange the code for an access token. PKCE helps protect that exchange by tying it to the original request.
>
> Next, my app checks that the token is present and hasn't expired. It also confirms access to the patient record provided by the sandbox before opening the dashboard.
>
> The SMART library uses the token to request authorized FHIR information. The token is never shown on the screen.

**Easy way to remember the order:** Sign in → code → access token → verify access → open dashboard.

## 6:45–7:35 | FHIR retrieval and processing

**1. [Show: Resources retrieved — index.html, lines 535–565](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L535-L565)**

> This is where my app requests information from FHIR. The patient ID from SMART tells the app which patient's records it can request. I pull patient details, procedures, observations and visits, along with available information about the signed-in provider.

**2. [Show: Patient-specific requests — index.html, lines 568–599](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L568-L599)**

> Here, I check that the records belong to the right patient. The app goes through all the returned pages and removes duplicate records. If a request fails, the app marks that information as unavailable.

**3. [Show: Clinician identity and event mapping — index.html, lines 601–615](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L601-L615)**

> This part turns the procedure and observation times into chart events. Visit records help me find room and visit information when it is available. That is how the app uses returned FHIR information for its chart review.

**Easy way to remember:** Request the records → check the patient → remove duplicates → use the times in the chart.

## 7:35–8:30 | Responsible development and patient data protection

**Show in order:**

1. [index.html — access token and authorization gate, lines 261–286](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L261-L286)
2. [index.html — patient-specific FHIR requests, lines 568–599](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L568-L599)
3. [index.html — separate simulated census, lines 681–701](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L681-L701)
4. [index.html — end session, lines 268–277](https://github.com/jj1323/smart-app-alt/blob/main/index.html#L268-L277)

**Say:**

> Protecting patient information is a priority in PeriopPulse. I require SMART authorization before opening any dashboard or report. The app checks the access token and uses the authorized patient context and read-only permissions to request records.
>
> To protect real patient information during development, I use synthetic data only. Demo event times stay separate from the authorized chart. Sample requests never receive the SMART token.
>
> I keep passwords and tokens out of GitHub and this recording. The app stores no patient records in its own database. Demo changes stay in memory, and ending the session clears local sign-in information.
>
> The app does not change source records, make clinical decisions or submit bills. Before hospital use, I would validate security, access policies, report storage and session protections with the hospital team.

**Limitations to understand:** The prototype clears local session storage but does not implement server-side token revocation. Downloads are local files, so production use would need hospital-approved controls for report handling. This is a staff-facing educational prototype, not a validated production system.

## 8:30–8:50 | Conclusion

**Show:** Repository README, staying on the GitHub scene.

**Say:**

> PeriopPulse brings surgical event times together so healthcare teams can see what needs attention before billing review.
>
> My goal is simple: more accurate documentation, better OR logistics, and less time spent searching for and correcting errors.
>
> PeriopPulse turns existing health information into something healthcare staff can act on. Thank you.

Requirement 6: Not applicable. PeriopPulse is staff-facing and has no patient-facing sharing feature.

## Optional reference links (not part of the timed presentation)

- [SMART metadata discovery for the optional configured EHR path](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L68-L83). The standalone SDK handles discovery itself.
- [Optional EHR census granted-scope check](https://github.com/jj1323/smart-app-alt/blob/main/smart-config.js#L85-L93).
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
