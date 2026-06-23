# Security Specification - Dina Minceur Reviews

## 1. Data Invariants
* Any read (get/list) of `reviews` is permitted publicly (anonymous and unauthenticated) to display reviews.
* Create operations are public/unauthenticated to allow any visitor to write a review.
* The fields `name`, `rating`, `text`, and `lang` are mandatory on creation.
* Rating must be an integer between 1 and 5.
* Update and delete operations on reviews are completely forbidden for clients.

## 2. Dirty Dozen payloads
Below are the 12 malicious payloads that should be blocked:
1. `MaliciousUpdate`: Bypassing read-only check to modify someone's review.
2. `MaliciousDelete`: Attempting to delete a review from client SDK.
3. `EmptyName`: Review with empty string for `name`.
4. `EmptyText`: Review with empty string for `text`.
5. `TooHighRating`: Review with rating > 5.
6. `TooLowRating`: Review with rating < 1.
7. `InvalidRatingType`: Review where `rating` is a string instead of an integer.
8. `MissingLanguageCode`: Review missing the `lang` field.
9. `JunkKeys`: Review with extra custom keys ("admin": true).
10. `MassiveText`: Review text of extremely large size (1MB).
11. `InvalidIDPoisoning`: Review ID containing invalid characters or excessively long.
12. `SpoofedTimestamp`: Review with a client-side timestamp injected for `createdAt` instead of server timestamp.

## 3. Test Cases (Mental & Logical Audit)
* `get` -> Allowed
* `list` -> Allowed
* `create` -> Allowed if schema matches isValidReview
* `update` -> Denied
* `delete` -> Denied
