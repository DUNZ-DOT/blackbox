# 🔧 GOOGLE OAUTH "LOCALHOST REFUSED TO CONNECT" FIX

## ❌ PROBLEM
When you sign in with Google, you get "localhost refused to connect" error.

## ✅ SOLUTION
You need to configure BOTH JavaScript origins AND redirect URIs in Google Cloud Console.

## 🛠️ STEP-BY-STEP FIX

### 1. Go to Google Cloud Console
- Open: https://console.cloud.google.com/
- Navigate to: **APIs & Services** > **Credentials**

### 2. Find Your OAuth Client
- Look for: `763626096383-03ptocafgne7g1igjrke7kcra0u0eb5r.apps.googleusercontent.com`
- Click **Edit** (pencil icon)

### 3. Configure Authorized JavaScript Origins
In the **Authorized JavaScript origins** section, add:
```
http://localhost:8000
```

### 4. Configure Authorized Redirect URIs
In the **Authorized redirect URIs** section, add:
```
http://localhost:8000/api/auth/callback/google
```

### 5. Save Changes
- Click **Save** at the bottom
- Wait a few minutes for changes to propagate

## 🔍 VERIFICATION CHECKLIST

### ✅ Your Current Configuration:
- **Client ID:** `763626096383-03ptocafgne7g1igjrke7kcra0u0eb5r.apps.googleusercontent.com`
- **Client Secret:** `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`
- **NEXTAUTH_URL:** `http://localhost:8000`
- **App Running On:** `http://localhost:8000`

### ✅ Required Google Cloud Console Settings:
- **JavaScript Origin:** `http://localhost:8000`
- **Redirect URI:** `http://localhost:8000/api/auth/callback/google`

## 🚀 TESTING AFTER FIX

1. **Wait 2-3 minutes** after saving in Google Cloud Console
2. Go to: `http://localhost:8000`
3. Click "Sign in with Google"
4. Complete Google authentication
5. You should be redirected back to `/calendar` successfully

## 🔧 ALTERNATIVE DEBUGGING

If the issue persists, check:

1. **Make sure your dev server is running:**
   ```bash
   npm run dev
   ```

2. **Verify the callback URL is accessible:**
   - Open: `http://localhost:8000/api/auth/callback/google`
   - Should show NextAuth callback page (not 404)

3. **Check browser network tab:**
   - Look for failed requests to localhost
   - Verify redirect URL matches exactly

## 📝 COMMON MISTAKES

❌ **Wrong redirect URI format:**
- Don't use: `http://localhost:8000/api/auth/callback`
- Use: `http://localhost:8000/api/auth/callback/google`

❌ **Missing JavaScript origins:**
- Must include: `http://localhost:8000`

❌ **HTTPS vs HTTP mismatch:**
- Use `http://` for localhost development
- Use `https://` for production domains

## 🎯 EXPECTED RESULT

After proper configuration:
1. Click "Sign in with Google" → Google OAuth page opens
2. Enter credentials → Google asks for permissions
3. Grant permissions → Redirects to `http://localhost:8000/api/auth/callback/google`
4. NextAuth processes callback → Redirects to `/calendar`
5. You're signed in and can access the calendar!
