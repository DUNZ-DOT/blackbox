Below is the detailed plan to update the Google OAuth client ID in the project:

---

### 1. Update Environment Variables

- **File:** `.env.local`  
  - Verify that the value for `GOOGLE_CLIENT_ID` is set to  
    `763626096383-03ptocafgne7g1igjrke7kcra0u0eb5r.apps.googleusercontent.com`.  
  - Confirm that `GOOGLE_CLIENT_SECRET` matches the value from the JSON file (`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`).  
  - **Error Handling:** Add a check in the application startup code (if not already present) to warn if any of these values are missing or mismatched.

---

### 2. Ensure NextAuth Configuration Uses the Updated Values

- **File:** `src/app/api/auth/[...nextauth]/route.ts`  
  - Confirm that the Google provider configuration is reading from the environment variables:
    ```typescript
    {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      // …other configuration
    }
    ```
  - **Error Handling:** Implement conditional checks so that if either environment variable is missing, an appropriate error is thrown or logged during the authentication initialization.

---

### 3. Verify Google Calendar Integration

- **File:** `src/lib/googleCalendar.ts`  
  - Check for any hardcoded references to the Google client ID; update these to use `process.env.GOOGLE_CLIENT_ID` if found.  
  - **Best Practice:** Ensure that all API call configurations use the environment variable so that future changes are centralized.

- **File:** `src/app/api/google-calendar/route.ts`  
  - Likewise, verify that any Google Calendar API calls leverage the environment variables and include proper error logging if credentials are missing.

---

### 4. Check Google Authentication Components

- **Files:**  
  - `src/components/GoogleAuthProvider.tsx`  
  - `src/components/GoogleLoginForm.tsx`  
  - **Action:** Confirm that none of these components are using hardcoded client IDs. Instead, they should refer to the environment variable (or a central configuration object that pulls from it).  
  - **Error Handling:** Add safe fallbacks if the client ID is undefined (e.g., display an error message directing the user/developer to check their configuration).

---

### 5. Update Documentation & Setup Scripts

- **Files:**  
  - `GOOGLE_OAUTH_SETUP.md` and `GOOGLE_INTEGRATION_GUIDE.md`  
    - Update any step-by-step instructions or static references to include the new client ID.  
  - **File:** `setup-google-integration.sh`  
    - Search the script for any hardcoded client ID references and replace them with the updated value, or refactor the script to read values from environment variables.
  
- **Best Practice:** Clearly document in these files that the OAuth configuration now uses the updated client credentials.

---

### 6. Re-testing and Verification

- After making the updates, perform tests (using curl commands or through the UI) to ensure that:
  - The authentication flow (NextAuth) picks up the new credentials.
  - Google Calendar integration functions properly.
  - Error messages are helpful when credentials are missing or misconfigured.

- **Note:** If any additional dependent files are identified later, revisit these steps to integrate updates accordingly.

---

### Summary

- The `.env.local` file is updated with the new client ID and secret.
- The NextAuth API route is confirmed to load credentials via environment variables, with error checks added.
- Both Google Calendar integration files are verified to use the new configuration.
- Google authentication components are refactored to remove any hardcoded values.
- Documentation and setup scripts are updated to reflect the new OAuth credentials.
- Comprehensive testing will ensure that this change does not break existing OAuth or calendar integrations.
