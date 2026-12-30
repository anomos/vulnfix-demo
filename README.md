# vulnfix-demo

**Deliberately outdated. Do not use this code.**

A small made-up program for demonstrating how a vulnerable dependency in a
shipped release gets found and fixed. It pins `lodash` 4.17.20, which has the
published advisory [CVE-2021-23337](https://github.com/advisories/GHSA-35jh-r3h4-6jhm),
fixed in 4.17.21. Later advisories exist for newer versions too; the demo fixes
only the one above.

It holds no real data and is never run as a service.

- `main`: ongoing development
- `release/1.0`: the version that "shipped"

```sh
npm ci
npm test
```
