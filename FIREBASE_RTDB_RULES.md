# Firebase Realtime Database rules for Zerify

If you see **"Saving request timed out"**, the Realtime Database is likely rejecting writes because default rules block all access.

## Steps

1. Open [Firebase Console](https://console.firebase.google.com/) → your project **zerify-a8c25**.
2. Go to **Build** → **Realtime Database** → **Rules**.
3. Replace the rules with the following (then click **Publish**):

```json
{
  "rules": {
    "kycRequests": {
      "$requestId": {
        ".read": true,
        ".write": "auth != null",
        "users": {
          "$phone": {
            ".read": true,
            ".write": true
          }
        }
      }
    },
    "indices": {
      "verifierRequests": {
        "$uid": {
          ".read": "auth != null && auth.uid == $uid",
          ".write": "auth != null && auth.uid == $uid"
        }
      },
      "userRequests": {
        "$phone": {
          ".read": true,
          ".write": "auth != null"
        }
      }
    },
    "recipientProfiles": {
      "$phoneDigits": {
        ".read": true,
        ".write": "auth != null"
      }
    }
  }
}
```

## What this allows

- **Verifiers** (signed in with email/password): create full documents under `kycRequests/{requestId}` (`.write` at request root requires auth).
- **Provers** (no Firebase auth): **read** any `kycRequests/{requestId}` (MVP — request IDs are unguessable; tighten for production), and **read/write** their own `users/{phone}` subtree so demo/ZK proofs can be stored later.
- **indices / recipientProfiles**: unchanged from above.

**Security note:** Public read on `kycRequests` is for the demo only. For production, use Firebase Auth for provers, custom claims, or a Cloud Function to return only the caller’s request slice.

After publishing, try **SEND KYC REQUEST** again.
