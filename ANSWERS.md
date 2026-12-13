# Week 14 – Auth0

## Easy Exercise 1: Improve Profile Page

### 1. Which fields were returned by the `/profile` endpoint?

The response contained these eight fields:

- `sid` – Session identifier.
- `nickname` – User's nickname.
- `name` – User's display name.
- `picture` – URL of the user's profile picture.
- `updated_at` – Date and time the profile was last updated.
- `email` – User's email address.
- `email_verified` – Indicates whether the email address has been verified.
- `sub` – Unique identifier for the Auth0 user.

### 2. Were there any unexpected fields?

Yes. I expected basic profile information such as name, email and picture. The response also included `sid`, `updated_at`, `email_verified` and `sub`, which provide session, account-status and identification information.

### 3. What was different between Auth0 and Firebase Authentication?

With Auth0, authentication was handled through an OpenID Connect login flow. The Express backend handled the authentication callback and maintained a session using cookies.

With Firebase Authentication, the frontend handled authentication using the Firebase SDK. The client obtained an ID token and sent it to the backend, where it could be verified.

### 4. Which approach was easier or harder?

Auth0 was relatively straightforward once the application domain, callback URLs, logout URLs and environment variables were configured correctly. However, configuring the authentication flow initially required careful attention to URLs and sessions.

Firebase required more setup on the frontend and backend to manage ID tokens, but its SDK made client-side authentication convenient.
