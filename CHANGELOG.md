# Changelog

All notable changes to RentWheels.

## Unreleased

### Added
- Contributing guide, code of conduct, security policy, and issue and pull request templates.
- Automatic checks on every push and pull request.
- README screenshot.

### Fixed
- Every page except the home page returned "not found" on Vercel.
- The enquiry form rejected all valid mobile numbers, and could react twice to one click.
- Search engines were pointed to an old address of the site.
- Booking enquiries were never delivered. The form now prepares an email for the customer to send, and the confirmation page no longer says an unsent request was received.
- The README said all rights were reserved, although the repository is MIT-licensed.
