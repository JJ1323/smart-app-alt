# PeriopPulse

**[Launch PeriopPulse](https://jj1323.github.io/smart-app-alt/launch.html)** · [View the source code](https://github.com/JJ1323/smart-app-alt)

PeriopPulse helps surgical teams answer three questions. Which patients need a chart review? Where are patients waiting? Which records need more information before the billing team can review them?

The app follows patients from preparation for surgery (pre-op) through the operating room (OR) and recovery. It brings recorded times together so staff can spot gaps without copying each time into a spreadsheet.

> **Use sample data only.** This is an educational prototype. Keep real patient information and hospital passwords out of the public app. Do not use it to make clinical decisions or evaluate staff.

## Try the app

You’ll use the **SMART Health IT sandbox**, a practice environment with fictional patients. SMART handles sign-in and access. FHIR (Fast Healthcare Interoperability Resources) is the standard the app uses to request and read health records.

### Sign in and find a case

1. Open the [launch page](https://jj1323.github.io/smart-app-alt/launch.html) in a browser with JavaScript and session storage enabled.
2. Choose **Nurse** and set **Work date** to **December 5, 2026**. This date includes an example of a discharge delay.
3. Select **Continue to SMART sign-in →**. Use the demo clinician and select **Login**. Choose a sample patient if prompted, remember the name, and select **Approve**. You don’t need a hospital account or a real password.
4. When you return, look for the simulated patient list, also called the **census**. Select **Charge nurse status board** and set **Show** to **Needs attention**.
5. Select **Open chart**. Compare the time the patient met discharge criteria with the time they left the post-anesthesia care unit (PACU).

For example, if a patient met discharge criteria at 14:00 and left at 14:40, the gap was 40 minutes. The app flags the chart for review. The times alone can’t tell you why the patient waited.

### Explore reports and the authorized chart

1. Return to the dashboard. Open **Reports → Daily Reports & Billing**. Check the date under **Overnight billing handoff** and select **Export daily billing Excel**. The file includes cases with incomplete records. Transportation columns show the request placed time, arrival time, and transporter name from the recorded arrival performer when available. The daily PACU CSV in Daily Reports & Billing and the monthly PACU patient-level CSV include the same three transportation columns. Simulated cases include sample transportation events; absent values are marked Not documented, and multiple distinct timestamps require review.
2. Go to **Dashboard → View SMART chart**. Check that the name matches the patient you chose at sign-in. Look for **Records returned before role filtering**.
3. Under **SMART chart history**, use **Show** to explore procedures, observations and visits. A patient may have a detailed health history with no recorded surgery times.
4. To return to the full practice group, open **Reports → Show simulated reports**. In the simulation, select the PeriopPulse logo to change your role, staff member or work date. The app assigns patients automatically.
5. Select **End session** when you finish. You’ll need to sign in again to reopen the workspace.

**Why do the counts change?** The simulation uses up to 372 sample patients, with up to 12 cases per day in December 2026. The authorized chart shows the patient you chose at sign-in. That patient’s records may be from another year. Check the source and dates above the reports. If a day is empty, choose a suggested date or try an earlier day in December 2026.

## 1. Who uses PeriopPulse?

The starter app displayed a patient record. PeriopPulse adds a daily patient list, staff assignments, timing checks and reports. Use **Find patient** to search by name or ID, or **Show** to narrow the list.

| Team member | What they can review |
| --- | --- |
| Surgeon | Seven steps during surgery, from entering the OR to completing room cleanup |
| Anesthesia clinician | Eleven events, including equipment checks, induction and the end of anesthesia |
| Registered nurse (RN) | Recovery times and missing entries for individual patients |
| Charge nurse | Cases that need attention across the unit |
| Manager | Patient volume by hour, room turnover and time spent in the OR |
| Patient services coordinator | Daily records and missing details for the next morning’s billing review |

### Which report should I open?

| Reports tab | What you’ll find |
| --- | --- |
| **Overview** | Daily case counts, recovery times, room turnover and chart completion |
| **Pre-Op** | Arrivals by hour, time spent preparing for surgery and time waiting for the OR |
| **OR Efficiency** | Cases by surgeon, expected and actual OR times, and gaps between cases in the same room |
| **Anesthesia** | Daily case details and a monthly download with starts and ends by hour |
| **PACU** | Arrivals and departures by hour, recovery stays, nurse activity and individual cases |
| **Daily Reports & Billing** | Separate reports for pre-procedure, anesthesia, surgery, PACU and Phase II recovery, plus a combined Excel handoff |

Use **Operation day** for daily reports and **Operation month** for monthly reports. Where available, choose **Yearly** to summarize the records available for that year. The sample year covers December only. Hourly charts and tables use the same counts. Times follow your browser’s local time zone and a 24-hour clock.

## 2. Where does the information come from?

### The authorized patient chart

A FHIR **resource** is a record about one subject, such as a patient, procedure or visit. After you approve access, the app uses the selected patient’s ID to find related records. The examples below use placeholders in braces.

| Resource | What it tells the app | Example request |
| --- | --- | --- |
| Patient | Name, birth date and medical record number, when available | `GET Patient/{patientId}` |
| Procedure | What procedure took place and when | `GET Procedure?subject=Patient/{patientId}&_count=100` |
| Observation | A recorded measurement or event and its time | `GET Observation?subject=Patient/{patientId}&_count=100` |
| Encounter | Visit dates, rooms and care team members | `GET Encounter?subject=Patient/{patientId}&_count=100` |
| Practitioner | The clinician’s identity | `GET Practitioner/{practitionerId}` |
| PractitionerRole | A clinician’s role or specialty | `GET PractitionerRole/{roleId}` |

In [index.html](index.html), `loadRecord()` calls `client.patient.read()` for the patient and `readProvider()` for the signed-in clinician. The latter uses `client.user.read()` when available.

Servers can support different ways to search. The `search()` function tries both `subject=Patient/{id}` and `patient={id}`. It reads each page of results, checks that each record belongs to the selected patient and removes duplicates by resource type and ID.

The `eventFromResource()` function looks for procedure times and observation times. It marks incomplete time ranges. Records that don’t match a surgical step remain visible in **SMART chart history**.

### The simulated workspace

[sandbox-training.js](sandbox-training.js) gets sample patients and doctors from the public SMART Health IT R4 server. It sends these requests without the access token used for the authorized chart.

~~~text
GET https://r4.smarthealthit.org/Patient?_count=250&_elements=id,name,gender,birthDate,deceased,active
GET https://r4.smarthealthit.org/Practitioner?_sort=given&_count=100&_elements=id,name,active,qualification
~~~

The app creates practice surgery times, estimated OR durations, nurse names and staff assignments in the browser. It keeps those details separate from the authorized patient’s records. Access to the practice list does not grant access to a hospital’s patient list.

## 3. How SMART sign-in works

The public demo uses a **standalone launch**. You start in a browser, outside an electronic health record (EHR) system.

1. **Find the sign-in service.** [launch.html](launch.html) calls `FHIR.oauth2.authorize()`. It passes the FHIR server address, called the **issuer** or `iss`, along with the app’s ID, requested permissions and return address. The SMART client library uses the server’s configuration to find where to send sign-in and token requests.
2. **Approve access.** The sandbox checks the demo user’s identity and asks for permission to share records. The workspace you chose controls the simulation. The server decides which records you can access.
3. **Return to PeriopPulse.** The sandbox sends the browser back with a short-lived authorization code and a value called `state`. The library uses that value to match the response to the sign-in request.
4. **Exchange the code.** In [index.html](index.html), `initializeSmartLaunch()` calls `FHIR.oauth2.ready()`. The library exchanges the code for an access token. It uses that token to make requests on the user’s behalf.
5. **Read the patient record.** PeriopPulse checks for an active token and reads the selected sandbox patient before opening the simulation. **View SMART chart** then loads the patient and related records. If you decline access or the session expires, sign in again.

### Sandbox settings

| Setting | What the app uses |
| --- | --- |
| Starting page | [Launch PeriopPulse](https://jj1323.github.io/smart-app-alt/launch.html) |
| FHIR server | SMART Health IT R4. See [the exact issuer in the launch code](https://github.com/JJ1323/smart-app-alt/blob/main/launch.html#L77-L87). The encoded part selects the practice scenario. |
| Public client ID | `perioppulse-sandbox` identifies the app. It does not grant access on its own. |
| Redirect URI | `https://jj1323.github.io/smart-app-alt/index.html` is where the browser returns. It must match the address registered for the app. |
| Client library | `fhirclient@3.0.1`, loaded from jsDelivr. The browser app has no built-in client secret. |

The library supports **Proof Key for Code Exchange (PKCE)**. When available, it sends a challenge at sign-in and a matching verifier when exchanging the code. The app uses the library’s default setting. See the [SMART JavaScript client guide](https://docs.smarthealthit.org/client-js/) and [PKCE settings](https://docs.smarthealthit.org/client-js/typedoc/interfaces/types.fhirclient.AuthorizeParams.html).

### What permissions does the app request?

SMART calls each permission a **scope**. [smart-config.js](smart-config.js) builds the list with `sandboxScopes(true)`. The ending `.rs` means **read and search**. The server can grant fewer permissions than the app requests.

| Scope | Purpose |
| --- | --- |
| `launch/patient` | Identify the patient selected at sign-in. |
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

### How a hospital launch would differ

A hospital can launch the app from a patient chart using an existing EHR sign-in. This needs hospital registration, an approved server address and a way to match staff roles to workspaces. For example, the app can look up a clinician’s active roles with `GET PractitionerRole?active=true&practitioner=Practitioner/{practitionerId}`.

The public demo leaves the hospital client ID and issuer blank and sets `enableCensus` to `false`. A hospital must enable broader access and the server must grant it before the app can search across patients. A hospital launch may request `online_access` to refresh the session while the user is online. See [SMART app registration](docs/SMART-APP-REGISTRATION.md).

## 4. How to read the results

### What the colors mean

| Status | What to check |
| --- | --- |
| Green · Compliant | The required times for this review are present and in order. |
| Yellow · Needs attention | A time is missing or incomplete, or an interval needs review. |
| Red · Out of order | An event appears to have happened before an earlier step. |
| Not documented, not recorded or — | The app could not find a usable value. |
| Unavailable or one search failed | A request failed. The results may be incomplete. |

An empty search means the server returned no matching records. A missing time does not prove that a patient missed care. Open **Data Quality Review** in Reports to see missing times and events recorded out of order.

### Which times does each team review?

- **Surgeon** — Patient enters the OR → procedure starts → incision → closing → procedure ends → patient leaves the OR → cleanup ends.
- **Anesthesia** — Physician ready → equipment check → anesthesia starts → induction → anesthesia ready → procedure starts → incision → closing → procedure ends → breathing tube or airway device removed → anesthesia ends.
- **Nurse and charge nurse** — Patient leaves the OR → arrives in PACU → meets discharge criteria → leaves PACU.
- **Recovery and billing staff** — Check chart verification, anesthesia readiness and any steps in Phase II, the next stage of recovery.

The PACU review flags two intervals. It flags **less than 30 minutes** from arrival to meeting discharge criteria when the times are in order. It also flags **more than 30 minutes** from meeting those criteria to leaving PACU. These are examples for training. A flag asks staff to check the record and the reason for the timing.

### How the app calculates time

| Measure | How to interpret it |
| --- | --- |
| Actual OR time | From the patient entering the room to leaving it. The surgeon may be present for only part of that time. |
| Expected OR time | A simulated estimate of 100–150 minutes. The app does not read a live hospital schedule. |
| OR time difference | Actual time minus expected time. A 125-minute case with a 110-minute estimate ran 15 minutes over. The comparison needs both values. |
| OR turnover | From one patient leaving to the next entering the same room on the same day. The adjustable target starts at 30 minutes. Check planned breaks and cleaning needs before assigning a cause. |
| Pre-op preparation | From pre-op arrival to completion of preparation. The next interval ends at OR arrival. The exact time the patient left pre-op may be unknown. |
| PACU stay | From arrival to departure. A patient arriving at 23:50 and leaving at 00:10 has a 20-minute stay. The two events count on different days. |

Missing or invalid intervals stay out of averages. They do not count as zero. Cases with no operation date cannot appear on a daily list. Overlapping or incomplete cases can prevent a turnover calculation.

## 5. Privacy, storage and limits

The public app runs on GitHub Pages and has no database of its own. It reads records and never writes changes back to the FHIR server.

| Information | Where it goes |
| --- | --- |
| Original records | Stay on the sandbox or authorized EHR server. Staff must correct source records in the EHR. |
| Chart previews, simulated times, staff assignments, edits and delay notes | Stay in page memory. Reloading or ending the session clears unsaved work. The app can generate practice cases again. |
| Role, work date, sign-in state and tokens | Stay in the browser tab’s session storage. **End session** clears local session storage. The EHR may still have an active session or token. |
| Excel and CSV (comma-separated values) downloads | Stay in Downloads or the folder you choose. Delete the files and any synced copies when you no longer need them. |

The daily handoff includes one row per accessible case, even if a time is missing. The app does not email the file, assign billing codes, approve claims or submit bills.

Keep passwords, tokens, client secrets and real patient details out of source code, logs, screenshots and recordings. Hide the browser address bar during sign-in. Browser backups, caches and server logs may keep information under separate policies.

Pages on the same web origin can share browser storage. A hospital deployment needs a dedicated approved site, access controls, security review, clinical testing and rules for keeping and deleting data.

## 6. Does “Kill the Clipboard” apply?

Requirement 6: Not applicable

PeriopPulse helps staff reuse chart information and export reports. The optional patient-facing feature covers ways for patients to share their own records. This app does not offer patient intake, an International Patient Summary (IPS), SMART Health Links or QR-based sharing.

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
| [smart-config.js](smart-config.js) | Sets permissions and maps hospital roles to workspaces. |
| [index.html](index.html) | Handles the return from sign-in, reads records and builds reports. |
| [sandbox-training.js](sandbox-training.js) | Loads public samples and creates simulated cases. |
| [billing-areas.js](billing-areas.js) | Checks documentation for each billing area. |
| [styles.css](styles.css) | Controls the layout, colors and charts. |
| [dashboard.test.cjs](dashboard.test.cjs) | Tests an older interface. Some controls and reports have changed since these tests were written. |

See the [registration guide](docs/SMART-APP-REGISTRATION.md) for hospital setup and the [demo outline](docs/credential-demo.md) for a recorded walkthrough.
