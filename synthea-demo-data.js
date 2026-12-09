/* Curated FHIR demo records generated with Synthea 4.0.0, seed 8141725. Perioperative checkpoints are synthetic offsets from each generated Procedure time. */
window.SYNTHEA_DEMO_CASES = {
  "ariel": {
    "key": "ariel",
    "alias": "Ariel",
    "anchor": "2020-09-23T11:55:57-05:00",
    "patient": {
      "resourceType": "Patient",
      "id": "b671a5c2-c117-5db8-6c64-1ae5acdce046",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "name": [
        {
          "use": "official",
          "text": "Ariel"
        }
      ],
      "gender": "female",
      "birthDate": "1982-12-01"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "b671a5c2-c117-5db8-7ef0-7c432d5bf061",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "11466000",
            "display": "Cesarean section (procedure)"
          }
        ],
        "text": "Cesarean section (procedure)"
      },
      "subject": {
        "reference": "Patient/b671a5c2-c117-5db8-6c64-1ae5acdce046"
      },
      "performedDateTime": "2020-09-23T11:55:57-05:00",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ariel-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/b671a5c2-c117-5db8-6c64-1ae5acdce046"
        },
        "effectiveDateTime": "2020-09-23T09:25:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ariel-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/b671a5c2-c117-5db8-6c64-1ae5acdce046"
        },
        "effectiveDateTime": "2020-09-23T10:55:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ariel-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/b671a5c2-c117-5db8-6c64-1ae5acdce046"
        },
        "effectiveDateTime": "2020-09-23T11:10:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ariel-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/b671a5c2-c117-5db8-6c64-1ae5acdce046"
        },
        "effectiveDateTime": "2020-09-23T11:47:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ariel-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/b671a5c2-c117-5db8-6c64-1ae5acdce046"
        },
        "effectiveDateTime": "2020-09-23T12:43:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ariel-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/b671a5c2-c117-5db8-6c64-1ae5acdce046"
        },
        "effectiveDateTime": "2020-09-23T12:55:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ariel-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/b671a5c2-c117-5db8-6c64-1ae5acdce046"
        },
        "effectiveDateTime": "2020-09-23T13:07:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ariel-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/b671a5c2-c117-5db8-6c64-1ae5acdce046"
        },
        "effectiveDateTime": "2020-09-23T13:17:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ariel-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/b671a5c2-c117-5db8-6c64-1ae5acdce046"
        },
        "effectiveDateTime": "2020-09-23T14:17:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ariel-11",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/b671a5c2-c117-5db8-6c64-1ae5acdce046"
        },
        "effectiveDateTime": "2020-09-23T15:05:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthea 4.0.0",
      "seed": 8141725,
      "population": 200
    },
    "offsets": [
      -150,
      -60,
      -45,
      -8,
      0,
      48,
      60,
      72,
      82,
      142,
      190
    ]
  },
  "eric": {
    "key": "eric",
    "alias": "Prince Eric",
    "anchor": "2022-03-10T19:15:21-06:00",
    "patient": {
      "resourceType": "Patient",
      "id": "6b2ddb5e-cbaa-9c07-aa59-ca35d751d706",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "name": [
        {
          "use": "official",
          "text": "Prince Eric"
        }
      ],
      "gender": "male",
      "birthDate": "1967-07-09"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "6b2ddb5e-cbaa-9c07-3bfb-c76e3169c3e3",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "699253003",
            "display": "Surgical manipulation of joint of knee (procedure)"
          }
        ],
        "text": "Surgical manipulation of joint of knee (procedure)"
      },
      "subject": {
        "reference": "Patient/6b2ddb5e-cbaa-9c07-aa59-ca35d751d706"
      },
      "performedDateTime": "2022-03-10T19:15:21-06:00",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "synthea-demo-eric-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/6b2ddb5e-cbaa-9c07-aa59-ca35d751d706"
        },
        "effectiveDateTime": "2022-03-10T17:25:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-eric-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/6b2ddb5e-cbaa-9c07-aa59-ca35d751d706"
        },
        "effectiveDateTime": "2022-03-10T18:30:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-eric-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/6b2ddb5e-cbaa-9c07-aa59-ca35d751d706"
        },
        "effectiveDateTime": "2022-03-10T18:45:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-eric-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/6b2ddb5e-cbaa-9c07-aa59-ca35d751d706"
        },
        "effectiveDateTime": "2022-03-10T19:10:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-eric-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/6b2ddb5e-cbaa-9c07-aa59-ca35d751d706"
        },
        "effectiveDateTime": "2022-03-10T19:49:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-eric-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/6b2ddb5e-cbaa-9c07-aa59-ca35d751d706"
        },
        "effectiveDateTime": "2022-03-10T20:00:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-eric-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/6b2ddb5e-cbaa-9c07-aa59-ca35d751d706"
        },
        "effectiveDateTime": "2022-03-10T20:10:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-eric-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/6b2ddb5e-cbaa-9c07-aa59-ca35d751d706"
        },
        "effectiveDateTime": "2022-03-10T20:20:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-eric-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/6b2ddb5e-cbaa-9c07-aa59-ca35d751d706"
        },
        "effectiveDateTime": "2022-03-10T21:00:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-eric-11",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/6b2ddb5e-cbaa-9c07-aa59-ca35d751d706"
        },
        "effectiveDateTime": "2022-03-10T21:40:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthea 4.0.0",
      "seed": 8141725,
      "population": 200
    },
    "offsets": [
      -110,
      -45,
      -30,
      -5,
      0,
      34,
      45,
      55,
      65,
      105,
      145
    ]
  },
  "triton": {
    "key": "triton",
    "alias": "King Triton",
    "anchor": "2018-07-03T20:59:55-05:00",
    "patient": {
      "resourceType": "Patient",
      "id": "1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "name": [
        {
          "use": "official",
          "text": "King Triton"
        }
      ],
      "gender": "female",
      "birthDate": "1970-05-31"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "1ab60bf9-4a83-08b0-93f0-0a6fc09e6802",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "63697000",
            "display": "Cardiopulmonary bypass operation (procedure)"
          }
        ],
        "text": "Cardiopulmonary bypass operation (procedure)"
      },
      "subject": {
        "reference": "Patient/1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb"
      },
      "performedDateTime": "2018-07-03T20:59:55-05:00",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "synthea-demo-triton-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb"
        },
        "effectiveDateTime": "2018-07-03T16:59:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-triton-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb"
        },
        "effectiveDateTime": "2018-07-03T19:29:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-triton-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb"
        },
        "effectiveDateTime": "2018-07-03T19:49:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-triton-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb"
        },
        "effectiveDateTime": "2018-07-03T20:49:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-triton-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb"
        },
        "effectiveDateTime": "2018-07-03T23:59:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-triton-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb"
        },
        "effectiveDateTime": "2018-07-04T00:24:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-triton-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb"
        },
        "effectiveDateTime": "2018-07-04T00:44:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-triton-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb"
        },
        "effectiveDateTime": "2018-07-04T00:59:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-triton-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb"
        },
        "effectiveDateTime": "2018-07-04T02:29:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-triton-11",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/1ab60bf9-4a83-08b0-53a6-8ab3712b7dbb"
        },
        "effectiveDateTime": "2018-07-04T03:29:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthea 4.0.0",
      "seed": 8141725,
      "population": 200
    },
    "offsets": [
      -240,
      -90,
      -70,
      -10,
      0,
      180,
      205,
      225,
      240,
      330,
      390
    ]
  },
  "sebastian": {
    "key": "sebastian",
    "alias": "Sebastian",
    "anchor": "2018-03-04T22:20:54-06:00",
    "patient": {
      "resourceType": "Patient",
      "id": "7089d786-cc83-b13e-ec3f-7a1c48e9ca4d",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "name": [
        {
          "use": "official",
          "text": "Sebastian"
        }
      ],
      "gender": "male",
      "birthDate": "1963-11-23",
      "deceasedDateTime": "2026-04-28T18:09:02-05:00"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "7089d786-cc83-b13e-6ae0-22579fbb36f3",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "63697000",
            "display": "Cardiopulmonary bypass operation (procedure)"
          }
        ],
        "text": "Cardiopulmonary bypass operation (procedure)"
      },
      "subject": {
        "reference": "Patient/7089d786-cc83-b13e-ec3f-7a1c48e9ca4d"
      },
      "performedDateTime": "2018-03-04T22:20:54-06:00",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "synthea-demo-sebastian-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/7089d786-cc83-b13e-ec3f-7a1c48e9ca4d"
        },
        "effectiveDateTime": "2018-03-04T18:50:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-sebastian-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/7089d786-cc83-b13e-ec3f-7a1c48e9ca4d"
        },
        "effectiveDateTime": "2018-03-04T20:55:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-sebastian-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/7089d786-cc83-b13e-ec3f-7a1c48e9ca4d"
        },
        "effectiveDateTime": "2018-03-04T21:15:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-sebastian-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/7089d786-cc83-b13e-ec3f-7a1c48e9ca4d"
        },
        "effectiveDateTime": "2018-03-04T22:10:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-sebastian-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/7089d786-cc83-b13e-ec3f-7a1c48e9ca4d"
        },
        "effectiveDateTime": "2018-03-05T00:55:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-sebastian-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/7089d786-cc83-b13e-ec3f-7a1c48e9ca4d"
        },
        "effectiveDateTime": "2018-03-05T01:15:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-sebastian-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/7089d786-cc83-b13e-ec3f-7a1c48e9ca4d"
        },
        "effectiveDateTime": "2018-03-05T01:30:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-sebastian-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/7089d786-cc83-b13e-ec3f-7a1c48e9ca4d"
        },
        "effectiveDateTime": "2018-03-05T01:45:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-sebastian-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/7089d786-cc83-b13e-ec3f-7a1c48e9ca4d"
        },
        "effectiveDateTime": "2018-03-05T03:15:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-sebastian-11",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/7089d786-cc83-b13e-ec3f-7a1c48e9ca4d"
        },
        "effectiveDateTime": "2018-03-05T04:10:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthea 4.0.0",
      "seed": 8141725,
      "population": 200
    },
    "offsets": [
      -210,
      -85,
      -65,
      -10,
      0,
      155,
      175,
      190,
      205,
      295,
      350
    ]
  },
  "flounder": {
    "key": "flounder",
    "alias": "Flounder",
    "anchor": "2019-06-12T15:15:42-05:00",
    "patient": {
      "resourceType": "Patient",
      "id": "94d0c0a0-5f10-20e3-9450-1781c55d4ba8",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "name": [
        {
          "use": "official",
          "text": "Flounder"
        }
      ],
      "gender": "female",
      "birthDate": "1990-01-17"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "94d0c0a0-5f10-20e3-f679-150fb950959b",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "11466000",
            "display": "Cesarean section (procedure)"
          }
        ],
        "text": "Cesarean section (procedure)"
      },
      "subject": {
        "reference": "Patient/94d0c0a0-5f10-20e3-9450-1781c55d4ba8"
      },
      "performedDateTime": "2019-06-12T15:15:42-05:00",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "synthea-demo-flounder-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/94d0c0a0-5f10-20e3-9450-1781c55d4ba8"
        },
        "effectiveDateTime": "2019-06-12T13:00:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-flounder-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/94d0c0a0-5f10-20e3-9450-1781c55d4ba8"
        },
        "effectiveDateTime": "2019-06-12T14:25:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-flounder-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/94d0c0a0-5f10-20e3-9450-1781c55d4ba8"
        },
        "effectiveDateTime": "2019-06-12T14:37:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-flounder-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/94d0c0a0-5f10-20e3-9450-1781c55d4ba8"
        },
        "effectiveDateTime": "2019-06-12T15:10:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-flounder-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/94d0c0a0-5f10-20e3-9450-1781c55d4ba8"
        },
        "effectiveDateTime": "2019-06-12T15:57:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-flounder-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/94d0c0a0-5f10-20e3-9450-1781c55d4ba8"
        },
        "effectiveDateTime": "2019-06-12T16:10:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-flounder-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/94d0c0a0-5f10-20e3-9450-1781c55d4ba8"
        },
        "effectiveDateTime": "2019-06-12T16:21:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-flounder-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/94d0c0a0-5f10-20e3-9450-1781c55d4ba8"
        },
        "effectiveDateTime": "2019-06-12T16:30:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-flounder-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/94d0c0a0-5f10-20e3-9450-1781c55d4ba8"
        },
        "effectiveDateTime": "2019-06-12T17:30:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-flounder-11",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/94d0c0a0-5f10-20e3-9450-1781c55d4ba8"
        },
        "effectiveDateTime": "2019-06-12T18:15:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthea 4.0.0",
      "seed": 8141725,
      "population": 200
    },
    "offsets": [
      -135,
      -50,
      -38,
      -5,
      0,
      42,
      55,
      66,
      75,
      135,
      180
    ]
  },
  "ursula": {
    "key": "ursula",
    "alias": "Ursula",
    "anchor": "2026-05-25T15:31:28-05:00",
    "patient": {
      "resourceType": "Patient",
      "id": "b8071a16-e45f-3680-7b4b-2b9514a56be6",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "name": [
        {
          "use": "official",
          "text": "Ursula"
        }
      ],
      "gender": "female",
      "birthDate": "1946-08-27"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "b8071a16-e45f-3680-263e-c23eb6c2717a",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "63697000",
            "display": "Cardiopulmonary bypass operation (procedure)"
          }
        ],
        "text": "Cardiopulmonary bypass operation (procedure)"
      },
      "subject": {
        "reference": "Patient/b8071a16-e45f-3680-7b4b-2b9514a56be6"
      },
      "performedDateTime": "2026-05-25T15:31:28-05:00",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ursula-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/b8071a16-e45f-3680-7b4b-2b9514a56be6"
        },
        "effectiveDateTime": "2026-05-25T11:36:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ursula-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/b8071a16-e45f-3680-7b4b-2b9514a56be6"
        },
        "effectiveDateTime": "2026-05-25T14:01:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ursula-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/b8071a16-e45f-3680-7b4b-2b9514a56be6"
        },
        "effectiveDateTime": "2026-05-25T14:21:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ursula-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/b8071a16-e45f-3680-7b4b-2b9514a56be6"
        },
        "effectiveDateTime": "2026-05-25T15:21:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ursula-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/b8071a16-e45f-3680-7b4b-2b9514a56be6"
        },
        "effectiveDateTime": "2026-05-25T18:16:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ursula-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/b8071a16-e45f-3680-7b4b-2b9514a56be6"
        },
        "effectiveDateTime": "2026-05-25T18:41:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ursula-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/b8071a16-e45f-3680-7b4b-2b9514a56be6"
        },
        "effectiveDateTime": "2026-05-25T18:56:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ursula-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/b8071a16-e45f-3680-7b4b-2b9514a56be6"
        },
        "effectiveDateTime": "2026-05-25T19:11:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ursula-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/b8071a16-e45f-3680-7b4b-2b9514a56be6"
        },
        "effectiveDateTime": "2026-05-25T20:46:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-ursula-11",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/b8071a16-e45f-3680-7b4b-2b9514a56be6"
        },
        "effectiveDateTime": "2026-05-25T21:36:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthea 4.0.0",
      "seed": 8141725,
      "population": 200
    },
    "offsets": [
      -235,
      -90,
      -70,
      -10,
      0,
      165,
      190,
      205,
      220,
      315,
      365
    ]
  },
  "scuttle": {
    "key": "scuttle",
    "alias": "Scuttle",
    "anchor": "2019-12-01T06:11:21-06:00",
    "patient": {
      "resourceType": "Patient",
      "id": "6955fda3-63d9-2c01-9e06-f3fde9515d46",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "name": [
        {
          "use": "official",
          "text": "Scuttle"
        }
      ],
      "gender": "female",
      "birthDate": "1986-08-10"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "6955fda3-63d9-2c01-1245-a51a37950818",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "11466000",
            "display": "Cesarean section (procedure)"
          }
        ],
        "text": "Cesarean section (procedure)"
      },
      "subject": {
        "reference": "Patient/6955fda3-63d9-2c01-9e06-f3fde9515d46"
      },
      "performedDateTime": "2019-12-01T06:11:21-06:00",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "synthea-demo-scuttle-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/6955fda3-63d9-2c01-9e06-f3fde9515d46"
        },
        "effectiveDateTime": "2019-12-01T03:51:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-scuttle-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/6955fda3-63d9-2c01-9e06-f3fde9515d46"
        },
        "effectiveDateTime": "2019-12-01T05:16:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-scuttle-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/6955fda3-63d9-2c01-9e06-f3fde9515d46"
        },
        "effectiveDateTime": "2019-12-01T05:31:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-scuttle-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/6955fda3-63d9-2c01-9e06-f3fde9515d46"
        },
        "effectiveDateTime": "2019-12-01T06:05:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-scuttle-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/6955fda3-63d9-2c01-9e06-f3fde9515d46"
        },
        "effectiveDateTime": "2019-12-01T06:51:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-scuttle-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/6955fda3-63d9-2c01-9e06-f3fde9515d46"
        },
        "effectiveDateTime": "2019-12-01T07:03:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-scuttle-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/6955fda3-63d9-2c01-9e06-f3fde9515d46"
        },
        "effectiveDateTime": "2019-12-01T07:13:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-scuttle-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/6955fda3-63d9-2c01-9e06-f3fde9515d46"
        },
        "effectiveDateTime": "2019-12-01T07:23:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-scuttle-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/6955fda3-63d9-2c01-9e06-f3fde9515d46"
        },
        "effectiveDateTime": "2019-12-01T08:23:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-scuttle-11",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/6955fda3-63d9-2c01-9e06-f3fde9515d46"
        },
        "effectiveDateTime": "2019-12-01T09:06:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthea 4.0.0",
      "seed": 8141725,
      "population": 200
    },
    "offsets": [
      -140,
      -55,
      -40,
      -6,
      0,
      40,
      52,
      62,
      72,
      132,
      175
    ]
  },
  "grimsby": {
    "key": "grimsby",
    "alias": "Grimsby",
    "anchor": "2017-12-07T00:38:23-06:00",
    "patient": {
      "resourceType": "Patient",
      "id": "101dc7ce-17b8-dba7-c6b8-44e57f6f3966",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "name": [
        {
          "use": "official",
          "text": "Grimsby"
        }
      ],
      "gender": "male",
      "birthDate": "1953-05-03"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "101dc7ce-17b8-dba7-e065-80166cd72452",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "63697000",
            "display": "Cardiopulmonary bypass operation (procedure)"
          }
        ],
        "text": "Cardiopulmonary bypass operation (procedure)"
      },
      "subject": {
        "reference": "Patient/101dc7ce-17b8-dba7-c6b8-44e57f6f3966"
      },
      "performedDateTime": "2017-12-07T00:38:23-06:00",
      "meta": {
        "source": "Synthea 4.0.0; seed 8141725; population 200"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "synthea-demo-grimsby-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/101dc7ce-17b8-dba7-c6b8-44e57f6f3966"
        },
        "effectiveDateTime": "2017-12-06T20:38:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-grimsby-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/101dc7ce-17b8-dba7-c6b8-44e57f6f3966"
        },
        "effectiveDateTime": "2017-12-06T23:08:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-grimsby-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/101dc7ce-17b8-dba7-c6b8-44e57f6f3966"
        },
        "effectiveDateTime": "2017-12-06T23:28:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-grimsby-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/101dc7ce-17b8-dba7-c6b8-44e57f6f3966"
        },
        "effectiveDateTime": "2017-12-07T00:28:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-grimsby-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/101dc7ce-17b8-dba7-c6b8-44e57f6f3966"
        },
        "effectiveDateTime": "2017-12-07T03:28:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-grimsby-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/101dc7ce-17b8-dba7-c6b8-44e57f6f3966"
        },
        "effectiveDateTime": "2017-12-07T03:53:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-grimsby-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/101dc7ce-17b8-dba7-c6b8-44e57f6f3966"
        },
        "effectiveDateTime": "2017-12-07T04:08:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-grimsby-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/101dc7ce-17b8-dba7-c6b8-44e57f6f3966"
        },
        "effectiveDateTime": "2017-12-07T04:23:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-grimsby-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/101dc7ce-17b8-dba7-c6b8-44e57f6f3966"
        },
        "effectiveDateTime": "2017-12-07T05:58:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "synthea-demo-grimsby-11",
        "meta": {
          "source": "Synthetic perioperative checkpoint derived from Synthea procedure time"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/101dc7ce-17b8-dba7-c6b8-44e57f6f3966"
        },
        "effectiveDateTime": "2017-12-07T06:58:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthea 4.0.0",
      "seed": 8141725,
      "population": 200
    },
    "offsets": [
      -240,
      -90,
      -70,
      -10,
      0,
      170,
      195,
      210,
      225,
      320,
      380
    ]
  },
  "belle": {
    "key": "belle",
    "alias": "Belle",
    "anchor": "2022-03-12T01:15:21-06:00",
    "patient": {
      "resourceType": "Patient",
      "id": "beauty-beast-belle-demo",
      "meta": {
        "source": "Synthetic Beauty and the Beast training patient; no real patient data"
      },
      "name": [
        {
          "use": "official",
          "text": "Belle"
        }
      ],
      "gender": "female",
      "birthDate": "1989-05-14"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "beauty-beast-belle-procedure",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "699253003",
            "display": "Surgical manipulation of joint of knee (procedure)"
          }
        ],
        "text": "Surgical manipulation of joint of knee (procedure)"
      },
      "subject": {
        "reference": "Patient/beauty-beast-belle-demo"
      },
      "performedDateTime": "2022-03-12T01:15:21-06:00",
      "meta": {
        "source": "Synthetic Beauty and the Beast training record"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "beauty-beast-belle-event-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/beauty-beast-belle-demo"
        },
        "effectiveDateTime": "2022-03-11T23:25:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-belle-event-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/beauty-beast-belle-demo"
        },
        "effectiveDateTime": "2022-03-12T00:30:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-belle-event-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/beauty-beast-belle-demo"
        },
        "effectiveDateTime": "2022-03-12T00:45:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-belle-event-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/beauty-beast-belle-demo"
        },
        "effectiveDateTime": "2022-03-12T01:10:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-belle-event-5",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/beauty-beast-belle-demo"
        },
        "effectiveDateTime": "2022-03-12T01:49:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-belle-event-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/beauty-beast-belle-demo"
        },
        "effectiveDateTime": "2022-03-12T02:00:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-belle-event-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/beauty-beast-belle-demo"
        },
        "effectiveDateTime": "2022-03-12T02:10:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-belle-event-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/beauty-beast-belle-demo"
        },
        "effectiveDateTime": "2022-03-12T02:20:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-belle-event-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/beauty-beast-belle-demo"
        },
        "effectiveDateTime": "2022-03-12T03:00:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-belle-event-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/beauty-beast-belle-demo"
        },
        "effectiveDateTime": "2022-03-12T03:40:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthetic training fixture",
      "seed": "beauty-beast",
      "population": 10
    },
    "offsets": [
      -110,
      -45,
      -30,
      -5,
      0,
      34,
      45,
      55,
      65,
      105,
      145
    ]
  },
  "beast": {
    "key": "beast",
    "alias": "The Beast",
    "anchor": "2018-07-06T01:59:55-05:00",
    "patient": {
      "resourceType": "Patient",
      "id": "beauty-beast-beast-demo",
      "meta": {
        "source": "Synthetic Beauty and the Beast training patient; no real patient data"
      },
      "name": [
        {
          "use": "official",
          "text": "The Beast"
        }
      ],
      "gender": "male",
      "birthDate": "1981-10-02"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "beauty-beast-beast-procedure",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "63697000",
            "display": "Cardiopulmonary bypass operation (procedure)"
          }
        ],
        "text": "Cardiopulmonary bypass operation (procedure)"
      },
      "subject": {
        "reference": "Patient/beauty-beast-beast-demo"
      },
      "performedDateTime": "2018-07-06T01:59:55-05:00",
      "meta": {
        "source": "Synthetic Beauty and the Beast training record"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "beauty-beast-beast-event-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/beauty-beast-beast-demo"
        },
        "effectiveDateTime": "2018-07-05T21:59:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-beast-event-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/beauty-beast-beast-demo"
        },
        "effectiveDateTime": "2018-07-06T00:29:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-beast-event-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/beauty-beast-beast-demo"
        },
        "effectiveDateTime": "2018-07-06T00:49:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-beast-event-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/beauty-beast-beast-demo"
        },
        "effectiveDateTime": "2018-07-06T01:49:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-beast-event-5",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/beauty-beast-beast-demo"
        },
        "effectiveDateTime": "2018-07-06T04:59:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-beast-event-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/beauty-beast-beast-demo"
        },
        "effectiveDateTime": "2018-07-06T05:24:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-beast-event-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/beauty-beast-beast-demo"
        },
        "effectiveDateTime": "2018-07-06T05:44:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-beast-event-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/beauty-beast-beast-demo"
        },
        "effectiveDateTime": "2018-07-06T05:59:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-beast-event-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/beauty-beast-beast-demo"
        },
        "effectiveDateTime": "2018-07-06T07:29:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-beast-event-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/beauty-beast-beast-demo"
        },
        "effectiveDateTime": "2018-07-06T08:29:55-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthetic training fixture",
      "seed": "beauty-beast",
      "population": 10
    },
    "offsets": [
      -240,
      -90,
      -70,
      -10,
      0,
      180,
      205,
      225,
      240,
      330,
      390
    ]
  },
  "lumiere": {
    "key": "lumiere",
    "alias": "Lumiere",
    "anchor": "2018-03-08T04:20:54-06:00",
    "patient": {
      "resourceType": "Patient",
      "id": "beauty-beast-lumiere-demo",
      "meta": {
        "source": "Synthetic Beauty and the Beast training patient; no real patient data"
      },
      "name": [
        {
          "use": "official",
          "text": "Lumiere"
        }
      ],
      "gender": "male",
      "birthDate": "1975-02-18",
      "deceasedDateTime": "2026-05-01T23:09:02-05:00"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "beauty-beast-lumiere-procedure",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "63697000",
            "display": "Cardiopulmonary bypass operation (procedure)"
          }
        ],
        "text": "Cardiopulmonary bypass operation (procedure)"
      },
      "subject": {
        "reference": "Patient/beauty-beast-lumiere-demo"
      },
      "performedDateTime": "2018-03-08T04:20:54-06:00",
      "meta": {
        "source": "Synthetic Beauty and the Beast training record"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "beauty-beast-lumiere-event-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/beauty-beast-lumiere-demo"
        },
        "effectiveDateTime": "2018-03-08T00:50:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-lumiere-event-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/beauty-beast-lumiere-demo"
        },
        "effectiveDateTime": "2018-03-08T02:55:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-lumiere-event-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/beauty-beast-lumiere-demo"
        },
        "effectiveDateTime": "2018-03-08T03:15:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-lumiere-event-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/beauty-beast-lumiere-demo"
        },
        "effectiveDateTime": "2018-03-08T04:10:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-lumiere-event-5",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/beauty-beast-lumiere-demo"
        },
        "effectiveDateTime": "2018-03-08T06:55:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-lumiere-event-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/beauty-beast-lumiere-demo"
        },
        "effectiveDateTime": "2018-03-08T07:15:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-lumiere-event-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/beauty-beast-lumiere-demo"
        },
        "effectiveDateTime": "2018-03-08T07:30:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-lumiere-event-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/beauty-beast-lumiere-demo"
        },
        "effectiveDateTime": "2018-03-08T07:45:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-lumiere-event-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/beauty-beast-lumiere-demo"
        },
        "effectiveDateTime": "2018-03-08T09:15:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-lumiere-event-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/beauty-beast-lumiere-demo"
        },
        "effectiveDateTime": "2018-03-08T10:10:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthetic training fixture",
      "seed": "beauty-beast",
      "population": 10
    },
    "offsets": [
      -210,
      -85,
      -65,
      -10,
      0,
      155,
      175,
      190,
      205,
      295,
      350
    ]
  },
  "cogsworth": {
    "key": "cogsworth",
    "alias": "Cogsworth",
    "anchor": "2017-12-11T06:38:23-06:00",
    "patient": {
      "resourceType": "Patient",
      "id": "beauty-beast-cogsworth-demo",
      "meta": {
        "source": "Synthetic Beauty and the Beast training patient; no real patient data"
      },
      "name": [
        {
          "use": "official",
          "text": "Cogsworth"
        }
      ],
      "gender": "male",
      "birthDate": "1969-11-23"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "beauty-beast-cogsworth-procedure",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "63697000",
            "display": "Cardiopulmonary bypass operation (procedure)"
          }
        ],
        "text": "Cardiopulmonary bypass operation (procedure)"
      },
      "subject": {
        "reference": "Patient/beauty-beast-cogsworth-demo"
      },
      "performedDateTime": "2017-12-11T06:38:23-06:00",
      "meta": {
        "source": "Synthetic Beauty and the Beast training record"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "beauty-beast-cogsworth-event-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/beauty-beast-cogsworth-demo"
        },
        "effectiveDateTime": "2017-12-11T02:38:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-cogsworth-event-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/beauty-beast-cogsworth-demo"
        },
        "effectiveDateTime": "2017-12-11T05:08:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-cogsworth-event-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/beauty-beast-cogsworth-demo"
        },
        "effectiveDateTime": "2017-12-11T05:28:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-cogsworth-event-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/beauty-beast-cogsworth-demo"
        },
        "effectiveDateTime": "2017-12-11T06:28:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-cogsworth-event-5",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/beauty-beast-cogsworth-demo"
        },
        "effectiveDateTime": "2017-12-11T09:28:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-cogsworth-event-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/beauty-beast-cogsworth-demo"
        },
        "effectiveDateTime": "2017-12-11T09:53:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-cogsworth-event-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/beauty-beast-cogsworth-demo"
        },
        "effectiveDateTime": "2017-12-11T10:08:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-cogsworth-event-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/beauty-beast-cogsworth-demo"
        },
        "effectiveDateTime": "2017-12-11T10:23:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-cogsworth-event-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/beauty-beast-cogsworth-demo"
        },
        "effectiveDateTime": "2017-12-11T11:58:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-cogsworth-event-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/beauty-beast-cogsworth-demo"
        },
        "effectiveDateTime": "2017-12-11T12:58:23-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthetic training fixture",
      "seed": "beauty-beast",
      "population": 10
    },
    "offsets": [
      -240,
      -90,
      -70,
      -10,
      0,
      170,
      195,
      210,
      225,
      320,
      380
    ]
  },
  "mrs-potts": {
    "key": "mrs-potts",
    "alias": "Mrs. Potts",
    "anchor": "2026-05-30T20:31:28-05:00",
    "patient": {
      "resourceType": "Patient",
      "id": "beauty-beast-mrs-potts-demo",
      "meta": {
        "source": "Synthetic Beauty and the Beast training patient; no real patient data"
      },
      "name": [
        {
          "use": "official",
          "text": "Mrs. Potts"
        }
      ],
      "gender": "female",
      "birthDate": "1964-08-09"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "beauty-beast-mrs-potts-procedure",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "63697000",
            "display": "Cardiopulmonary bypass operation (procedure)"
          }
        ],
        "text": "Cardiopulmonary bypass operation (procedure)"
      },
      "subject": {
        "reference": "Patient/beauty-beast-mrs-potts-demo"
      },
      "performedDateTime": "2026-05-30T20:31:28-05:00",
      "meta": {
        "source": "Synthetic Beauty and the Beast training record"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "beauty-beast-mrs-potts-event-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/beauty-beast-mrs-potts-demo"
        },
        "effectiveDateTime": "2026-05-30T16:36:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-mrs-potts-event-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/beauty-beast-mrs-potts-demo"
        },
        "effectiveDateTime": "2026-05-30T19:01:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-mrs-potts-event-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/beauty-beast-mrs-potts-demo"
        },
        "effectiveDateTime": "2026-05-30T19:21:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-mrs-potts-event-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/beauty-beast-mrs-potts-demo"
        },
        "effectiveDateTime": "2026-05-30T20:21:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-mrs-potts-event-5",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/beauty-beast-mrs-potts-demo"
        },
        "effectiveDateTime": "2026-05-30T23:16:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-mrs-potts-event-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/beauty-beast-mrs-potts-demo"
        },
        "effectiveDateTime": "2026-05-30T23:41:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-mrs-potts-event-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/beauty-beast-mrs-potts-demo"
        },
        "effectiveDateTime": "2026-05-30T23:56:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-mrs-potts-event-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/beauty-beast-mrs-potts-demo"
        },
        "effectiveDateTime": "2026-05-31T00:11:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-mrs-potts-event-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/beauty-beast-mrs-potts-demo"
        },
        "effectiveDateTime": "2026-05-31T01:46:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-mrs-potts-event-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/beauty-beast-mrs-potts-demo"
        },
        "effectiveDateTime": "2026-05-31T02:36:28-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthetic training fixture",
      "seed": "beauty-beast",
      "population": 10
    },
    "offsets": [
      -235,
      -90,
      -70,
      -10,
      0,
      165,
      190,
      205,
      220,
      315,
      365
    ]
  },
  "chip": {
    "key": "chip",
    "alias": "Chip",
    "anchor": "2019-06-18T20:15:42-05:00",
    "patient": {
      "resourceType": "Patient",
      "id": "beauty-beast-chip-demo",
      "meta": {
        "source": "Synthetic Beauty and the Beast training patient; no real patient data"
      },
      "name": [
        {
          "use": "official",
          "text": "Chip"
        }
      ],
      "gender": "male",
      "birthDate": "2012-04-01"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "beauty-beast-chip-procedure",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "11466000",
            "display": "Cesarean section (procedure)"
          }
        ],
        "text": "Cesarean section (procedure)"
      },
      "subject": {
        "reference": "Patient/beauty-beast-chip-demo"
      },
      "performedDateTime": "2019-06-18T20:15:42-05:00",
      "meta": {
        "source": "Synthetic Beauty and the Beast training record"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "beauty-beast-chip-event-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/beauty-beast-chip-demo"
        },
        "effectiveDateTime": "2019-06-18T18:00:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-chip-event-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/beauty-beast-chip-demo"
        },
        "effectiveDateTime": "2019-06-18T19:25:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-chip-event-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/beauty-beast-chip-demo"
        },
        "effectiveDateTime": "2019-06-18T19:37:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-chip-event-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/beauty-beast-chip-demo"
        },
        "effectiveDateTime": "2019-06-18T20:10:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-chip-event-5",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/beauty-beast-chip-demo"
        },
        "effectiveDateTime": "2019-06-18T20:57:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-chip-event-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/beauty-beast-chip-demo"
        },
        "effectiveDateTime": "2019-06-18T21:10:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-chip-event-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/beauty-beast-chip-demo"
        },
        "effectiveDateTime": "2019-06-18T21:21:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-chip-event-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/beauty-beast-chip-demo"
        },
        "effectiveDateTime": "2019-06-18T21:30:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-chip-event-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/beauty-beast-chip-demo"
        },
        "effectiveDateTime": "2019-06-18T22:30:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-chip-event-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/beauty-beast-chip-demo"
        },
        "effectiveDateTime": "2019-06-18T23:15:42-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthetic training fixture",
      "seed": "beauty-beast",
      "population": 10
    },
    "offsets": [
      -135,
      -50,
      -38,
      -5,
      0,
      42,
      55,
      66,
      75,
      135,
      180
    ]
  },
  "gaston": {
    "key": "gaston",
    "alias": "Gaston",
    "anchor": "2019-12-08T12:11:21-06:00",
    "patient": {
      "resourceType": "Patient",
      "id": "beauty-beast-gaston-demo",
      "meta": {
        "source": "Synthetic Beauty and the Beast training patient; no real patient data"
      },
      "name": [
        {
          "use": "official",
          "text": "Gaston"
        }
      ],
      "gender": "male",
      "birthDate": "1986-06-30"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "beauty-beast-gaston-procedure",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "11466000",
            "display": "Cesarean section (procedure)"
          }
        ],
        "text": "Cesarean section (procedure)"
      },
      "subject": {
        "reference": "Patient/beauty-beast-gaston-demo"
      },
      "performedDateTime": "2019-12-08T12:11:21-06:00",
      "meta": {
        "source": "Synthetic Beauty and the Beast training record"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "beauty-beast-gaston-event-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/beauty-beast-gaston-demo"
        },
        "effectiveDateTime": "2019-12-08T09:51:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-gaston-event-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/beauty-beast-gaston-demo"
        },
        "effectiveDateTime": "2019-12-08T11:16:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-gaston-event-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/beauty-beast-gaston-demo"
        },
        "effectiveDateTime": "2019-12-08T11:31:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-gaston-event-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/beauty-beast-gaston-demo"
        },
        "effectiveDateTime": "2019-12-08T12:05:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-gaston-event-5",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/beauty-beast-gaston-demo"
        },
        "effectiveDateTime": "2019-12-08T12:51:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-gaston-event-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/beauty-beast-gaston-demo"
        },
        "effectiveDateTime": "2019-12-08T13:03:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-gaston-event-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/beauty-beast-gaston-demo"
        },
        "effectiveDateTime": "2019-12-08T13:13:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-gaston-event-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/beauty-beast-gaston-demo"
        },
        "effectiveDateTime": "2019-12-08T13:23:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-gaston-event-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/beauty-beast-gaston-demo"
        },
        "effectiveDateTime": "2019-12-08T14:23:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-gaston-event-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/beauty-beast-gaston-demo"
        },
        "effectiveDateTime": "2019-12-08T15:06:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthetic training fixture",
      "seed": "beauty-beast",
      "population": 10
    },
    "offsets": [
      -140,
      -55,
      -40,
      -6,
      0,
      40,
      52,
      62,
      72,
      132,
      175
    ]
  },
  "maurice": {
    "key": "maurice",
    "alias": "Maurice",
    "anchor": "2020-10-01T16:55:57-05:00",
    "patient": {
      "resourceType": "Patient",
      "id": "beauty-beast-maurice-demo",
      "meta": {
        "source": "Synthetic Beauty and the Beast training patient; no real patient data"
      },
      "name": [
        {
          "use": "official",
          "text": "Maurice"
        }
      ],
      "gender": "male",
      "birthDate": "1958-01-17"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "beauty-beast-maurice-procedure",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "11466000",
            "display": "Cesarean section (procedure)"
          }
        ],
        "text": "Cesarean section (procedure)"
      },
      "subject": {
        "reference": "Patient/beauty-beast-maurice-demo"
      },
      "performedDateTime": "2020-10-01T16:55:57-05:00",
      "meta": {
        "source": "Synthetic Beauty and the Beast training record"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "beauty-beast-maurice-event-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/beauty-beast-maurice-demo"
        },
        "effectiveDateTime": "2020-10-01T14:25:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-maurice-event-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/beauty-beast-maurice-demo"
        },
        "effectiveDateTime": "2020-10-01T15:55:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-maurice-event-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/beauty-beast-maurice-demo"
        },
        "effectiveDateTime": "2020-10-01T16:10:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-maurice-event-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/beauty-beast-maurice-demo"
        },
        "effectiveDateTime": "2020-10-01T16:47:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-maurice-event-5",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/beauty-beast-maurice-demo"
        },
        "effectiveDateTime": "2020-10-01T17:43:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-maurice-event-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/beauty-beast-maurice-demo"
        },
        "effectiveDateTime": "2020-10-01T17:55:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-maurice-event-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/beauty-beast-maurice-demo"
        },
        "effectiveDateTime": "2020-10-01T18:07:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-maurice-event-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/beauty-beast-maurice-demo"
        },
        "effectiveDateTime": "2020-10-01T18:17:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-maurice-event-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/beauty-beast-maurice-demo"
        },
        "effectiveDateTime": "2020-10-01T19:17:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-maurice-event-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/beauty-beast-maurice-demo"
        },
        "effectiveDateTime": "2020-10-01T20:05:57-05:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthetic training fixture",
      "seed": "beauty-beast",
      "population": 10
    },
    "offsets": [
      -150,
      -60,
      -45,
      -8,
      0,
      48,
      60,
      72,
      82,
      142,
      190
    ]
  },
  "wardrobe": {
    "key": "wardrobe",
    "alias": "Madame de la Grande Bouche",
    "anchor": "2022-03-20T01:15:21-06:00",
    "patient": {
      "resourceType": "Patient",
      "id": "beauty-beast-wardrobe-demo",
      "meta": {
        "source": "Synthetic Beauty and the Beast training patient; no real patient data"
      },
      "name": [
        {
          "use": "official",
          "text": "Madame de la Grande Bouche"
        }
      ],
      "gender": "female",
      "birthDate": "1972-09-12"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "beauty-beast-wardrobe-procedure",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "699253003",
            "display": "Surgical manipulation of joint of knee (procedure)"
          }
        ],
        "text": "Surgical manipulation of joint of knee (procedure)"
      },
      "subject": {
        "reference": "Patient/beauty-beast-wardrobe-demo"
      },
      "performedDateTime": "2022-03-20T01:15:21-06:00",
      "meta": {
        "source": "Synthetic Beauty and the Beast training record"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "beauty-beast-wardrobe-event-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/beauty-beast-wardrobe-demo"
        },
        "effectiveDateTime": "2022-03-19T23:25:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-wardrobe-event-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/beauty-beast-wardrobe-demo"
        },
        "effectiveDateTime": "2022-03-20T00:30:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-wardrobe-event-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/beauty-beast-wardrobe-demo"
        },
        "effectiveDateTime": "2022-03-20T00:45:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-wardrobe-event-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/beauty-beast-wardrobe-demo"
        },
        "effectiveDateTime": "2022-03-20T01:10:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-wardrobe-event-5",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/beauty-beast-wardrobe-demo"
        },
        "effectiveDateTime": "2022-03-20T01:49:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-wardrobe-event-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/beauty-beast-wardrobe-demo"
        },
        "effectiveDateTime": "2022-03-20T02:00:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-wardrobe-event-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/beauty-beast-wardrobe-demo"
        },
        "effectiveDateTime": "2022-03-20T02:10:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-wardrobe-event-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/beauty-beast-wardrobe-demo"
        },
        "effectiveDateTime": "2022-03-20T02:20:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-wardrobe-event-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/beauty-beast-wardrobe-demo"
        },
        "effectiveDateTime": "2022-03-20T03:00:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-wardrobe-event-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/beauty-beast-wardrobe-demo"
        },
        "effectiveDateTime": "2022-03-20T03:40:21-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthetic training fixture",
      "seed": "beauty-beast",
      "population": 10
    },
    "offsets": [
      -110,
      -45,
      -30,
      -5,
      0,
      34,
      45,
      55,
      65,
      105,
      145
    ]
  },
  "plumette": {
    "key": "plumette",
    "alias": "Plumette",
    "anchor": "2018-03-15T04:20:54-06:00",
    "patient": {
      "resourceType": "Patient",
      "id": "beauty-beast-plumette-demo",
      "meta": {
        "source": "Synthetic Beauty and the Beast training patient; no real patient data"
      },
      "name": [
        {
          "use": "official",
          "text": "Plumette"
        }
      ],
      "gender": "female",
      "birthDate": "1992-12-05",
      "deceasedDateTime": "2026-05-08T23:09:02-05:00"
    },
    "procedure": {
      "resourceType": "Procedure",
      "id": "beauty-beast-plumette-procedure",
      "status": "completed",
      "code": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "63697000",
            "display": "Cardiopulmonary bypass operation (procedure)"
          }
        ],
        "text": "Cardiopulmonary bypass operation (procedure)"
      },
      "subject": {
        "reference": "Patient/beauty-beast-plumette-demo"
      },
      "performedDateTime": "2018-03-15T04:20:54-06:00",
      "meta": {
        "source": "Synthetic Beauty and the Beast training record"
      },
      "performer": [
        {
          "actor": {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        }
      ]
    },
    "observations": [
      {
        "resourceType": "Observation",
        "id": "beauty-beast-plumette-event-1",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia pre-operative assessment"
        },
        "subject": {
          "reference": "Patient/beauty-beast-plumette-demo"
        },
        "effectiveDateTime": "2018-03-15T00:50:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-plumette-event-2",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia start"
        },
        "subject": {
          "reference": "Patient/beauty-beast-plumette-demo"
        },
        "effectiveDateTime": "2018-03-15T02:55:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-plumette-event-3",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "General anesthesia induction"
        },
        "subject": {
          "reference": "Patient/beauty-beast-plumette-demo"
        },
        "effectiveDateTime": "2018-03-15T03:15:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-plumette-event-4",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Surgical incision"
        },
        "subject": {
          "reference": "Patient/beauty-beast-plumette-demo"
        },
        "effectiveDateTime": "2018-03-15T04:10:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-plumette-event-5",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Skin closure"
        },
        "subject": {
          "reference": "Patient/beauty-beast-plumette-demo"
        },
        "effectiveDateTime": "2018-03-15T06:55:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-procedure-surgeon",
            "display": "Dr. Coral Reef · Procedure Surgeon (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-plumette-event-6",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Anesthesia end"
        },
        "subject": {
          "reference": "Patient/beauty-beast-plumette-demo"
        },
        "effectiveDateTime": "2018-03-15T07:15:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-anesthesiologist",
            "display": "Dr. Avery Morgan · Anesthesiologist (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-plumette-event-7",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of operating room"
        },
        "subject": {
          "reference": "Patient/beauty-beast-plumette-demo"
        },
        "effectiveDateTime": "2018-03-15T07:30:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-circulating-nurse",
            "display": "Nurse Shelly · Circulating RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-plumette-event-8",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Arrival in post-anesthesia care unit (PACU)"
        },
        "subject": {
          "reference": "Patient/beauty-beast-plumette-demo"
        },
        "effectiveDateTime": "2018-03-15T07:45:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-plumette-event-9",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "PACU discharge criteria met"
        },
        "subject": {
          "reference": "Patient/beauty-beast-plumette-demo"
        },
        "effectiveDateTime": "2018-03-15T09:15:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      },
      {
        "resourceType": "Observation",
        "id": "beauty-beast-plumette-event-10",
        "meta": {
          "source": "Synthetic perioperative checkpoint for training only"
        },
        "status": "final",
        "code": {
          "text": "Out of PACU"
        },
        "subject": {
          "reference": "Patient/beauty-beast-plumette-demo"
        },
        "effectiveDateTime": "2018-03-15T10:10:54-06:00",
        "performer": [
          {
            "reference": "Practitioner/synthetic-pacu-nurse",
            "display": "Nurse Marina · PACU RN (synthetic)"
          }
        ]
      }
    ],
    "source": {
      "generator": "Synthetic training fixture",
      "seed": "beauty-beast",
      "population": 10
    },
    "offsets": [
      -210,
      -85,
      -65,
      -10,
      0,
      155,
      175,
      190,
      205,
      295,
      350
    ]
  }
};
