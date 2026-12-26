# CloudWise Test Cases

| ID | Test | Input | Expected result |
|---|---|---|---|
| TC-01 | Health endpoint | GET `/health` | HTTP 200 and status `ok` |
| TC-02 | Service recommendation | High control, high expertise | IaaS |
| TC-03 | Deployment recommendation | High sensitivity/security | Private or Hybrid Cloud |
| TC-04 | Cost calculation | 2 VMs, 730 hours, 100 GB storage | Basic monthly cost `$84.40` |
| TC-05 | Cost comparison | Valid resource values | Scalable cost is higher |
| TC-06 | Scaling simulation | Minimum 2, maximum 6 | Exactly 24 records within limits |
| TC-07 | Invalid cost input | Negative VM count | HTTP 400 |
| TC-08 | Frontend build | `npm run build` | Production build completes |

Run automated tests:

```powershell
cd C:\Cloud_Hackathon\backend
npm test
```
