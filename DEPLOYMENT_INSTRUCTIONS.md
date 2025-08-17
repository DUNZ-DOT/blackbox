# 🚀 Digital Calendar - Deployment Instructions

## Quick Deploy to Vercel (Recommended)

### Step 1: Prepare Your Repository
1. **Push your code to GitHub** (if not already done):
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

### Step 2: Deploy to Vercel
1. **Go to [Vercel.com](https://vercel.com)**
2. **Sign up/Login** with your GitHub account
3. **Click "New Project"**
4. **Import your GitHub repository**
5. **Configure the project**:
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: **/** (leave default)
   - Build Command: **npm run build** (auto-detected)
   - Output Directory: **.next** (auto-detected)

### Step 3: Add Environment Variables
In Vercel dashboard, go to **Settings > Environment Variables** and add:

```env
NEXTAUTH_URL=https://your-app-name.vercel.app
NEXTAUTH_SECRET=your-generated-secret-key
GOOGLE_CLIENT_ID=763626096383-03ptocafgne7g1igjrke7kcra0u0eb5r.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### Step 4: Update Google OAuth Settings
1. **Go to [Google Cloud Console](https://console.cloud.google.com/)**
2. **Navigate to APIs & Services > Credentials**
3. **Edit your OAuth 2.0 Client**
4. **Add Authorized Redirect URIs**:
   ```
   https://your-app-name.vercel.app/api/auth/callback/google
   ```
5. **Add Authorized JavaScript Origins**:
   ```
   https://your-app-name.vercel.app
   ```

### Step 5: Deploy!
1. **Click "Deploy"** in Vercel
2. **Wait for build to complete** (2-3 minutes)
3. **Your app will be live** at `https://your-app-name.vercel.app`

---

## Alternative: Deploy to Netlify

### Step 1: Build Settings
1. **Go to [Netlify.com](https://netlify.com)**
2. **Connect GitHub repository**
3. **Configure build settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: `18.x`

### Step 2: Environment Variables
Add in Netlify dashboard:
```env
NEXTAUTH_URL=https://your-site-name.netlify.app
NEXTAUTH_SECRET=your-generated-secret
GOOGLE_CLIENT_ID=763626096383-03ptocafgne7g1igjrke7kcra0u0eb5r.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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
```

---

## Alternative: Deploy to Railway

### Step 1: Railway Setup
1. **Go to [Railway.app](https://railway.app)**
2. **Connect GitHub repository**
3. **Railway auto-detects Next.js**

### Step 2: Environment Variables
Add in Railway dashboard:
```env
NEXTAUTH_URL=${{RAILWAY_STATIC_URL}}
NEXTAUTH_SECRET=your-generated-secret
GOOGLE_CLIENT_ID=763626096383-03ptocafgne7g1igjrke7kcra0u0eb5r.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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
PORT=3000
```

---

## 🔧 Post-Deployment Checklist

### ✅ Test Your Deployed App
1. **Visit your deployed URL**
2. **Test Google Sign-in flow**
3. **Create a test event**
4. **Verify Google Calendar sync**
5. **Test on mobile devices**

### ✅ Monitor Performance
- Check Vercel Analytics
- Monitor API response times
- Watch for any error logs

### ✅ Security Verification
- Ensure HTTPS is working
- Verify OAuth redirect URIs
- Test authentication flow

---

## 🌐 Custom Domain (Optional)

### Vercel Custom Domain
1. **Go to Vercel Dashboard > Domains**
2. **Add your custom domain**
3. **Update DNS records** as instructed
4. **Update Google OAuth settings** with new domain
5. **Update NEXTAUTH_URL** environment variable

---

## 📊 Expected Performance

### Build Time
- **Vercel**: ~2-3 minutes
- **Netlify**: ~3-4 minutes
- **Railway**: ~2-3 minutes

### Runtime Performance
- **Cold start**: <1 second
- **Page load**: <2 seconds
- **API response**: <500ms

---

## 🚨 Troubleshooting

### Common Issues

**1. OAuth Callback Error**
- ✅ Check redirect URIs in Google Console
- ✅ Verify NEXTAUTH_URL matches deployed URL
- ✅ Ensure HTTPS is used in production

**2. Environment Variables Not Working**
- ✅ Redeploy after adding variables
- ✅ Check variable names (case-sensitive)
- ✅ Verify no extra spaces in values

**3. Build Failures**
- ✅ Check Node.js version (use 18.x)
- ✅ Verify all dependencies in package.json
- ✅ Check build logs for specific errors

**4. Google Calendar API Errors**
- ✅ Verify Google Calendar API is enabled
- ✅ Check API quotas and limits
- ✅ Ensure proper scopes in OAuth consent

---

## 📞 Support Resources

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Deployment**: https://nextjs.org/docs/deployment
- **NextAuth.js Docs**: https://next-auth.js.org/deployment
- **Google OAuth Setup**: https://developers.google.com/identity/protocols/oauth2

---

## 🎉 Your Digital Calendar is Now Live!

Once deployed, your users can access the Digital Calendar at your deployed URL and sign in with their Google accounts to manage their calendars with full Google Calendar synchronization.

**Features Available to Users:**
- ✅ Google OAuth Authentication
- ✅ Real-time Google Calendar Sync
- ✅ Multi-view Calendar (Daily/Weekly/Monthly)
- ✅ Event Creation & Management
- ✅ Notifications & Reminders
- ✅ Mobile-responsive Design
- ✅ Electoral Commission Activities

**Next Steps:**
1. Share the URL with your users
2. Monitor usage and performance
3. Collect user feedback
4. Plan future enhancements
