# SMART Procedure Review

A provider-only SMART on FHIR R4 workspace for nurses, procedure clinicians, anesthesiology, and PACU staff to review operation event times in an EHR patient chart. It reads the chart’s patient, procedure, and observation data plus the authenticated clinician context. It lists events by clinical time and flags missing timestamps or reversed intervals.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | EHR SMART redirect target and provider operation timeline review. |
| `health.html` | Static hosting smoke check. |
| `.nojekyll` | Serves the files as-is on GitHub Pages. |

## Launch and publish

Launch the app from an authorized EHR clinician session with a patient chart in context. The app has no patient sign-in, patient portal, or patient self-service workflow. Configure the EHR app registration for `launch/patient openid fhirUser patient/Patient.read patient/Procedure.read patient/Observation.read user/Patient.read user/Procedure.read user/Observation.read user/Practitioner.read user/PractitionerRole.read`. The `patient/` scopes support the active chart; the `user/` scopes let provider and charge-nurse dashboards search across charts. Without user-level chart scopes, the dashboard can show only the active chart. Register the app with the EHR authorization server and use its registered client ID and redirect URL.

To publish on GitHub Pages, select **Settings → Pages → Deploy from a branch**, then choose `main` and `/(root)`. The default project site URLs are:

| Page | URL |
| --- | --- |
| App | `https://<owner>.github.io/<repo>/` |
| Health check | `https://<owner>.github.io/<repo>/health.html` |

## Status rules

- **Green / happy:** every returned Procedure and Observation has a usable clinical event time, and any explicit start/end interval is valid. The table is sorted chronologically.
- **Yellow / neutral:** one or more records have no usable clinical event time, or no events were returned.
- **Red / sad:** a resource has an explicit period whose end precedes its start.

An empty resource search can mean the chart has no matching records or the server does not support the requested search. This timeline reviews available FHIR data; it does not infer undocumented operation checkpoints. Confirm the source chart when resolving an alert.

## Synthetic anesthesia example

Select a fictional clinician and sample case, then choose **Enter provider demo** to preview one of eight fictional cases without launching SMART or accessing an EHR chart. Demo clinicians include characters from *ER* and *Grey’s Anatomy*. This selector is not an authentication system: it collects no password and grants no access to real records. Live access still requires an authorized EHR SMART launch. Patient and Procedure records are curated from Synthea 4.0.0 FHIR R4 output generated with seed `8141725` and population setting `200`; Little Mermaid names are display aliases.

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

Each case keeps its generated Synthea Patient and completed Procedure event time. Anesthesia assessment, anesthesia start, induction, incision, closure, anesthesia end, out-of-operating-room, PACU arrival, PACU discharge criteria met, and out-of-PACU events are FHIR Observations with synthetic offsets around that generated Procedure time. These added checkpoints make complete, ordered demo timelines; they do not represent Synthea-authored clinical events. The event table attributes each step to a synthetic anesthesiologist, procedure surgeon, circulating nurse, or PACU nurse. The app visibly labels the records as synthetic.

The curated records and checkpoint offsets are bundled in `synthea-demo-data.js` for static hosting. To regenerate the population with Synthea, use the same release and seed with `-p 200` and FHIR export enabled; the eight cases are selected from that generated population.
