# PeriopPulse | SMART on FHIR demonstration

**Jennifer Johnston** · HL7 credential presentation

### Application

[Launch PeriopPulse](https://jj1323.github.io/smart-app-alt/launch.html)

### SMART authorization

| Topic | Source code |
| --- | --- |
| Standalone launch, FHIR server, client ID, redirect URI and starting authorization | [launch.html](https://github.com/jj1323/smart-app-alt/blob/57dd70a8cbf4e9e7f762809bdf5b7469aa9d2c68/launch.html#L67-L89) |
| Requested scopes — all three labeled groups | [smart-config.js](https://github.com/jj1323/smart-app-alt/blob/57dd70a8cbf4e9e7f762809bdf5b7469aa9d2c68/smart-config.js#L40-L66) |
| Completing authorization | [FHIR.oauth2.ready()](https://github.com/jj1323/smart-app-alt/blob/57dd70a8cbf4e9e7f762809bdf5b7469aa9d2c68/index.html#L357-L361) |
| Access token and authorization check | [index.html](https://github.com/jj1323/smart-app-alt/blob/57dd70a8cbf4e9e7f762809bdf5b7469aa9d2c68/index.html#L261-L288) |
| Authorized patient context | [index.html](https://github.com/jj1323/smart-app-alt/blob/57dd70a8cbf4e9e7f762809bdf5b7469aa9d2c68/index.html#L442-L452) |

### FHIR retrieval and processing

| Topic | Source code |
| --- | --- |
| Resources retrieved | [index.html](https://github.com/jj1323/smart-app-alt/blob/57dd70a8cbf4e9e7f762809bdf5b7469aa9d2c68/index.html#L492-L511) |
| Patient-specific requests and duplicate checks | [index.html](https://github.com/jj1323/smart-app-alt/blob/57dd70a8cbf4e9e7f762809bdf5b7469aa9d2c68/index.html#L546-L577) |
| Clinician identity and event-time mapping | [index.html](https://github.com/jj1323/smart-app-alt/blob/57dd70a8cbf4e9e7f762809bdf5b7469aa9d2c68/index.html#L579-L593) |

### Responsible development

| Topic | Source code |
| --- | --- |
| Separate simulated data | [index.html](https://github.com/jj1323/smart-app-alt/blob/57dd70a8cbf4e9e7f762809bdf5b7469aa9d2c68/index.html#L659-L679) |
| Sample-data requests without the SMART token | [sandbox-training.js](https://github.com/jj1323/smart-app-alt/blob/57dd70a8cbf4e9e7f762809bdf5b7469aa9d2c68/sandbox-training.js#L1-L12) |
| Local sign-out | [index.html](https://github.com/jj1323/smart-app-alt/blob/57dd70a8cbf4e9e7f762809bdf5b7469aa9d2c68/index.html#L268-L279) |

### Conclusion

[PeriopPulse README](https://github.com/jj1323/smart-app-alt#readme) · [Source repository](https://github.com/jj1323/smart-app-alt)
