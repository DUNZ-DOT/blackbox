# 🚨 Quick Fix for Google OAuth Error

## Current Issue: `redirect_uri_mismatch`

The error occurs because your Google OAuth client needs the redirect URI configured.

## 🔧 Immediate Fix Required

### Step 1: Add Redirect URI to Google Cloud Console

1. **Go to Google Cloud Console**: https://console.cloud.google.com/
2. **Navigate to**: APIs & Services → Credentials
3. **Find your OAuth client**: `163966929634-46plg7vebufkimh1qhusijov8p2sacot`
4. **Click on it** to open the configuration
5. **In "Authorized redirect URIs" section, ADD**:
   ```
   http://localhost:8000/api/auth/callback/google
   ```
6. **Click "Save"**

### Step 2: Get Your Client Secret
While you're in the same screen:
1. **Copy the "Client Secret"** value
2. **Update your `.env.local` file**:
   ```env
   GOOGLE_CLIENT_SECRET=your_actual_client_secret_here
   ```

## 🎯 Expected Redirect URI

The application is trying to redirect to:
```
http://localhost:8000/api/auth/callback/google
```

This EXACT URL must be added to your Google OAuth client's authorized redirect URIs.

## ⚡ Alternative: Test Without Google OAuth

If you want to test the calendar functionality immediately without setting up Google OAuth, I can create a demo mode that bypasses authentication:

### Option A: Demo Mode (No Google Required)
- Skip Google authentication
- Use local storage for events
- Test all calendar features
- Add Google OAuth later

### Option B: Complete Google Setup (Recommended)
- Full Google Calendar integration
- Real authentication
- Production-ready setup

## 🔍 Verification Steps

After adding the redirect URI:
1. **Restart the development server**:
   ```bash
   # Stop current server (Ctrl+C)
   npm run dev
   ```
2. **Test the login**: Go to http://localhost:8000
3. **Click "Sign in with Google"**
4. **Should redirect to Google's consent screen**

## 📋 Checklist

- [ ] Add `http://localhost:8000/api/auth/callback/google` to authorized redirect URIs
- [ ] Copy and add the Client Secret to `.env.local`
- [ ] Restart the development server
- [ ] Test Google sign-in

## 🆘 If Still Having Issues

The redirect URI must match EXACTLY:
- ✅ `http://localhost:8000/api/auth/callback/google`
- ❌ `https://localhost:8000/api/auth/callback/google` (wrong protocol)
- ❌ `http://localhost:3000/api/auth/callback/google` (wrong port)
- ❌ `http://127.0.0.1:8000/api/auth/callback/google` (wrong host)

---

**🎯 Once you add the redirect URI, the Google authentication will work perfectly!**

Would you like me to create a demo mode for immediate testing, or do you prefer to complete the Google OAuth setup first?
