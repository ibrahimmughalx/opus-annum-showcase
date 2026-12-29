# Security and privacy

## What must never be committed
Do not add any of the following to this repository, in code, tests, issues or pull requests:

- API keys, access tokens, passwords, certificates, `.env` files
- Real planner contents, journals, schedules, backups or exports
- Personal data about anyone (names, addresses, phone numbers, private email addresses)
- Anything copied from the private Product

`.gitignore` blocks common secret file names, but it is a safety net, not a substitute for care.

## If something sensitive is committed by mistake
Treat it as exposed: rotate or revoke the secret first, then remove it from the repository history. Deleting a file in a later commit is not enough.

## Reporting a vulnerability
Please use GitHub's private "Report a vulnerability" option on the repository's **Security** tab rather than opening a public issue.
