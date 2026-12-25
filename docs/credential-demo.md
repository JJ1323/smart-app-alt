# Fall 2026 demonstration plan

Use OBS Studio to capture readable application and source windows with microphone narration in your own words. Hide the address bar, browser storage, network panels, other tabs and notifications. Use public sample records only. Rehearse the README launch on the deployed version.

| Time | Evidence to show and explain |
| --- | --- |
| 0:00-0:50 | Introduce the users, the evidence-based documentation problem and the purpose of PeriopPulse using the suggested opening below. Show dashboards only after SMART authorization. |
| 0:50-2:00 | Launch the deployed root in a new tab. Show simulated clinician sign-in, patient selection and approval. Distinguish the public demonstration roster from the selected patient. Click View SMART chart. |
| 2:00-3:15 | Compare the selected patient with the chart. Show loadRecord, search and eventFromResource in index.html. Explain how patient references connect resources, which records came back and how role filtering works. |
| 3:15-5:50 | Show actual source on screen. In launch.html point out the standalone issuer, discovery, client ID, callback and authorize call. Walk through each scope in smart-config.js and explain reduced grants. In index.html follow initializeSmartLaunch through ready, code exchange, patient context and authorized client requests. Use the README as preparation. Never show actual token values. |
| 5:50-6:45 | Show returned counts versus visible events. Return to the simulation on December 5, 2026, open the unit or charge nurse census, and demonstrate green compliant, yellow missing times and red out-of-order cases. Open a flagged chart to show the checkpoint and explanation. |
| 6:45-7:30 | Explain synthetic data, read-only access, secret protection, storage, downloads and validation limits. |

## Suggested oral presentation wording (0:00–0:50)

> I developed PeriopPulse to address a documentation problem in perioperative care. Even when a surgical event occurs, its time may be missing or inaccurate in the electronic health record. Bradley and colleagues reported in 2026 that 17% of surgical event timestamps recorded by nurses were incorrect. Stone and colleagues estimated over $703,000 in lost anesthesia reimbursement over 30 months in one health system. A randomized trial found 87% anesthesia start-time documentation compliance with alerts, compared with 41% without them. PeriopPulse helps surgeons, anesthesiologists, nurses, charge nurses, and patient services coordinators identify discrepancies before billing. The goal is to improve data quality, patient safety, and revenue integrity.

Speak the figures as rounded values and use the [APA references in the README](../README.md#references-apa-7th-edition) as your source list. This opening takes approximately 50 seconds at a steady speaking pace.

## Demonstrate the three documentation statuses (5:50–6:45)

Use the authorized simulated December 5 census (Charge nurse status board for nursing, or All unit patients for a surgeon/anesthesiologist). With Show set to All patients, point to the green, yellow and red rows. Switch the Show filter to each status, then open a flagged chart. If time allows, repeat from the surgeon and anesthesia workspaces.

> A green Compliant status means the required timestamps for this role's review are present and in the expected order. Yellow identifies a missing timestamp that needs review, and red identifies an event recorded out of sequence. In this simulation, a missing anesthesia start time or a closing time earlier than incision will be flagged. In the nursing view, a missing discharge-criteria timestamp or PACU end time before discharge criteria is also flagged. The statuses are calculated from the recorded times, not assigned manually. A flag is a reason to review the source record, not proof that care was missed.

For the PACU timing warning, a simulated delay over 30 minutes requires review and a reason in the source record. These simulation cases are separate from the authorized SMART patient's actual returned resources; all corrections here stay in the training session.

### Optional financial and evidence talking points (for questions or a longer presentation)

- **Why timing matters:** Anesthesia reimbursement includes time units, so a missed start or end time can lead to underbilling or overbilling. Surgical timestamps also matter for clinical handoffs, operating room utilization, facility charging when time-based, and billing reconciliation.
- **Financial example:** In 2024, Warren and colleagues reported that a Yale New Haven Hospital education initiative was associated with a decrease in estimated monthly anesthesia underbilling from $52,302 to $29,300. That is $23,002 less in estimated loss per month when comparing the first and last months.
- **Why an alert-based application:** Freundlich and colleagues (2013) found 87% anesthesia start-time documentation compliance in an automated-alert group compared with 41% in a control group. At Memorial Sloan Kettering Cancer Center, Tollinche and colleagues (2020) reported an increase in on-time immediate preoperative assessment documentation from 76% to 88% after automated reminders.
- **What I can claim:** These published findings support the need for PeriopPulse. They are not PeriopPulse's measured outcomes. A hospital pilot would need to evaluate documentation completeness, timeliness, false-positive alerts, and reimbursement effects. The anesthesia cost figures are estimates, not a nationwide cost total, and may impact the hospital or the anesthesia practice.

Watch the entire uploaded YouTube video signed out. Verify clear audio, readable code, no credentials and a total runtime of at most 10:00. Check the app and repository links signed out. Submit the app, matching repository with README, and accessible video through the [HL7 submission page](https://confluence.hl7.org/spaces/HBC2C/pages/513542882/Submission+Link) by December 27, 2026 at 11:59 PM EST. See the [course requirements](https://confluence.hl7.org/spaces/HBC2C/pages/513541787/Week+12-13+Fall+2026+Credential+Requirements).
