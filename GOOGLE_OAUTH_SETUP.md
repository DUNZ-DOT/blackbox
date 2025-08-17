# Google OAuth Setup Guide

## 🔧 Current Status
✅ **Google Client ID Configured**: `163966929634-46plg7vebufkimh1qhusijov8p2sacot.apps.googleusercontent.com`
⚠️ **Missing**: Google Client Secret and Redirect URI configuration

## 🚀 Complete Setup Steps

### Step 1: Get Your Google Client Secret
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project (the one with Client ID: `163966929634-46plg7vebufkimh1qhusijov8p2sacot`)
3. Navigate to **APIs & Services** → **Credentials**
4. Find your OAuth 2.0 Client ID
5. Click on it to view details
6. Copy the **Client Secret**

### Step 2: Configure Authorized Redirect URIs
In the same OAuth client configuration, add these redirect URIs:

**For Development:**
```
http://localhost:8000/api/auth/callback/google
```

**For Production (replace with your domain):**
```
https://yourdomain.com/api/auth/callback/google
```

### Step 3: Update Environment Variables
Replace `your_google_client_secret_here` in `.env.local` with your actual client secret:

```env
# Google OAuth Configuration
GOOGLE_CLIENT_ID=163966929634-46plg7vebufkimh1qhusijov8p2sacot.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=YOUR_ACTUAL_CLIENT_SECRET_HERE

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:8000
NEXTAUTH_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
```

### Step 4: Enable Required APIs
Make sure these APIs are enabled in your Google Cloud project:
- **Google Calendar API**
- **Google People API** (for profile information)

To enable them:
1. Go to **APIs & Services** → **Library**
2. Search for "Google Calendar API" and enable it
3. Search for "Google People API" and enable it

### Step 5: Configure OAuth Consent Screen
1. Go to **APIs & Services** → **OAuth consent screen**
2. Fill in the required information:
   - **App name**: Digital Calendar
   - **User support email**: Your email
   - **Developer contact information**: Your email
3. Add scopes:
   - `../auth/userinfo.email`
   - `../auth/userinfo.profile`
   - `../auth/calendar`
   - `../auth/calendar.events`

### Step 6: Test the Application
1. Restart your development server:
   ```bash
   npm run dev
   ```
2. Open http://localhost:8000
3. Click "Sign in with Google"
4. Complete the OAuth flow

## 🔍 Troubleshooting

### Error: "redirect_uri_mismatch"
- **Cause**: The redirect URI in your Google OAuth client doesn't match the one being used
- **Solution**: Add `http://localhost:8000/api/auth/callback/google` to authorized redirect URIs

### Error: "invalid_client"
- **Cause**: Client secret is missing or incorrect
- **Solution**: Update the `GOOGLE_CLIENT_SECRET` in `.env.local`

### Error: "access_denied"
- **Cause**: OAuth consent screen not properly configured
- **Solution**: Complete the OAuth consent screen setup

## 📋 Required Scopes
The application requests these Google API scopes:
- `openid` - Basic authentication
- `email` - User email address
- `profile` - User profile information
- `https://www.googleapis.com/auth/calendar` - Calendar access
- `https://www.googleapis.com/auth/calendar.events` - Calendar events management

## 🎯 Next Steps After Setup
Once Google OAuth is working:
1. Test creating events in the calendar
2. Test Google Calendar synchronization
3. Verify notifications are working
4. Test on mobile devices for responsiveness

## 📞 Support
If you encounter issues:
1. Check the browser console for error messages
2. Verify all environment variables are set correctly
3. Ensure redirect URIs match exactly (including http/https)
4. Check that required APIs are enabled in Google Cloud Console

---

**🔑 Your Google Client ID is already configured. Just add the client secret and redirect URIs to complete the setup!**
