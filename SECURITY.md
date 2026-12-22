# Security policy

RentWheels handles booking enquiries, so reports are taken seriously.

## Supported versions
Only the latest code on `main` is supported.

## Reporting a vulnerability
**Please don't open a public issue.** Use
[Report a vulnerability](https://github.com/Diyan4444/RentWheels/security/advisories/new) and describe the problem, how to reproduce it
and what an attacker could do. Leave out real passwords, keys and personal data.

## What counts
Examples: exposing enquiry details, script injection through form fields or the URL, or a way to flood the enquiry form.

## How the project protects data
- The site is static, and no payment details are collected.
- `netlify.toml` sets security headers on the Netlify deployment.
