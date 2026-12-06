# SMART Procedure Review

A provider-facing SMART on FHIR R4 app for reviewing operation events in a patient chart. It reads the patient and provider context plus the patient’s `Procedure` and `Observation` resources, then lists events by clinical time and flags missing timestamps or reversed time intervals.

FHIR represents an individual provider with `Practitioner` (and, where applicable, `PractitionerRole`); there is no `Provider` resource type.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | SMART redirect target and operation timeline review. |
| `launch.html` | Standalone SMART R4 launch for selecting a patient in the SMART Health IT sandbox. |
| `health.html` | Static hosting smoke check. |
| `.nojekyll` | Serves the files as-is on GitHub Pages. |

## Launch and publish

The app requests `patient/Patient.read`, `patient/Procedure.read`, `patient/Observation.read`, and user-level `Practitioner`/`PractitionerRole` read scopes. The standalone launcher opens the SMART Health IT R4 sandbox and supplies patient context. In production, register the app with the EHR authorization server and use its registered client ID and redirect URL.

To publish on GitHub Pages, select **Settings → Pages → Deploy from a branch**, then choose `main` and `/(root)`. The default project site URLs are:

| Page | URL |
| --- | --- |
| App | `https://<owner>.github.io/<repo>/` |
| Health check | `https://<owner>.github.io/<repo>/health.html` |
| Standalone launch | `https://<owner>.github.io/<repo>/launch.html` |

## Status rules

- **Green / happy:** every returned Procedure and Observation has a usable clinical event time, and any explicit start/end interval is valid. The table is sorted chronologically.
- **Yellow / neutral:** one or more records have no usable clinical event time, or no events were returned.
- **Red / sad:** a resource has an explicit period whose end precedes its start.

An empty resource search can mean the chart has no matching records or the server does not support the requested search. This timeline reviews available FHIR data; it does not infer undocumented operation checkpoints. Confirm the source chart when resolving an alert.

## Synthetic anesthesia example

Choose **View synthetic anesthesia example** on the signed-out screen to preview a fictional operation timeline without launching SMART or accessing a patient chart. The example uses April 18, 2025 timestamps: anesthesia assessment 07:15, anesthesia start 07:30, induction 07:42, incision and procedure 08:05, skin closure 09:02, anesthesia end 09:18, and PACU arrival 09:32 (UTC−05:00). The screen labels this data as synthetic.
