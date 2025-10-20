# Circles365 Website - Setup Guide for App Store Submission

This guide walks you through setting up your website for App Store submission in 10 minutes.

## ⏱️ Quick Setup (10 minutes)

### Step 1: Update Email Addresses (2 minutes)

Replace all placeholder emails in the following files:

**Files to update:**
- `privacy.html` - Search for `support@circles365.app`
- `terms.html` - Search for `support@circles365.app`
- `contact.html` - All email addresses at the top
- `index.html` - Download button link (if applicable)

**Search & Replace:**
```
support@circles365.app        → your-email@yourcompany.com
legal@circles365.app          → your-legal-email@yourcompany.com
bugs@circles365.app           → your-support-email@yourcompany.com
features@circles365.app       → your-support-email@yourcompany.com
```

### Step 2: Add Your App Store ID (1 minute)

In `index.html`, find this line:
```html
<a href="https://apps.apple.com/app/circles365/[YOUR_APP_ID]"
```

Replace `[YOUR_APP_ID]` with your numeric App Store ID:
```html
<a href="https://apps.apple.com/app/circles365/1234567890"
```

### Step 3: Update Social Links (1 minute)

In `index.html` and footer sections, update:
```html
<a href="https://twitter.com" target="_blank">Twitter</a>
<a href="https://instagram.com" target="_blank">Instagram</a>
```

To:
```html
<a href="https://twitter.com/yourhandle" target="_blank">Twitter</a>
<a href="https://instagram.com/yourprofile" target="_blank">Instagram</a>
```

(Or remove these links if you don't have social profiles)

### Step 4: Host Your Website (3 minutes)

Choose one option:

#### **Option A: GitHub Pages (Easiest - FREE)**
1. Go to GitHub.com → Create new repository
2. Name it `circles365-website`
3. Upload all files from this folder
4. Go to Settings → Pages → Source: main branch
5. Your URL: `https://yourusername.github.io/circles365-website`

#### **Option B: Netlify (Easy - FREE)**
1. Go to Netlify.com
2. Drag and drop this folder
3. Deploy automatically
4. Get your URL instantly

#### **Option C: Custom Domain**
1. Buy domain (GoDaddy, Namecheap, etc.)
2. Host files on shared hosting or cloud
3. Point domain to your host

### Step 5: Test Everything (2 minutes)

- [ ] Homepage loads correctly
- [ ] All links work
- [ ] Privacy policy is readable
- [ ] Terms of Service is complete
- [ ] Contact page is functional
- [ ] Website is mobile-friendly (view on phone)

### Step 6: Verify for App Store (1 minute)

Open App Store Connect and verify:
- [ ] Website URL is correct and live
- [ ] Privacy Policy URL works
- [ ] All contact information is accurate
- [ ] Privacy policy covers:
  - Location services usage
  - Photo library access
  - iCloud synchronization
  - Data storage and security

---

## 📋 Pre-Submission Checklist

### Legal & Privacy (Most Important)
- [ ] Privacy policy is complete and accurate
- [ ] Privacy policy mentions all app permissions
- [ ] Contact email address for privacy requests
- [ ] GDPR section (if serving EU)
- [ ] CCPA section (if serving California)
- [ ] Data deletion instructions

### Technical Requirements
- [ ] Website has HTTPS (secure connection)
- [ ] Website is mobile-responsive
- [ ] All links are working
- [ ] Pages load in under 3 seconds
- [ ] No broken images
- [ ] Form email works (test it!)

### Content Requirements
- [ ] App description is accurate
- [ ] Features listed match actual app
- [ ] Terms of Service is complete
- [ ] Contact information is current
- [ ] No misleading claims

### App Store Connect
- [ ] Website URL added to app info
- [ ] Privacy Policy URL added
- [ ] Support website/contact info added
- [ ] Categories match app functionality

---

## 🔗 App Store Connect Setup

### Where to add links:

1. **App Information → URL**
   - Add: `https://yourdomain.com` or your GitHub Pages URL

2. **App Information → Privacy Policy**
   - Add: `https://yourdomain.com/privacy.html`

3. **Support → Support URL**
   - Add: `https://yourdomain.com/contact.html`

4. **Support → Support Email**
   - Add: your-support-email@company.com

5. **General → Primary Category**
   - Select: Photography or relevant category

---

## 📱 Mobile Testing

Test your website on actual devices:

1. On your iPhone/iPad, open Safari
2. Navigate to your website URL
3. Check each page:
   - [ ] Homepage looks good
   - [ ] Text is readable
   - [ ] Buttons are clickable
   - [ ] No horizontal scrolling
   - [ ] Images load properly

4. Test on Android Chrome (for testing responsiveness)

---

## ✅ Common Issues & Fixes

### Issue: "Privacy policy URL not working"
- [ ] Check you're using HTTPS (not HTTP)
- [ ] Verify the URL is correct
- [ ] Clear browser cache and try again
- [ ] Test on different browser

### Issue: "Email not working"
- [ ] Verify email address is correct
- [ ] Test sending email from App Store form
- [ ] Add email to spam filter whitelist
- [ ] Try contact@yourcompany.com instead

### Issue: "Website looks bad on mobile"
- [ ] All pages are responsive by default
- [ ] Check browser zoom is at 100%
- [ ] Clear cache and refresh (Cmd+Shift+R)
- [ ] Test in Safari and Chrome

### Issue: "GitHub Pages not showing"
- [ ] Wait 1-2 minutes after uploading
- [ ] Check Settings → Pages is enabled
- [ ] Verify branch is set to "main"
- [ ] Try incognito mode to clear cache

---

## 🎯 Final Pre-Submission Checklist

Complete ALL items before submitting:

### Content
- [ ] Company name is correct everywhere
- [ ] All contact emails are accurate
- [ ] Privacy policy matches app behavior
- [ ] No typos or grammar errors
- [ ] Links are current and working

### Technical
- [ ] Website HTTPS enabled
- [ ] Mobile responsive (test on phone)
- [ ] Loads fast (< 3 seconds)
- [ ] All pages accessible
- [ ] No broken images/links

### Legal
- [ ] Privacy policy covers all data collection
- [ ] Privacy policy explains iCloud sync
- [ ] Privacy policy explains location services
- [ ] Privacy policy has contact for requests
- [ ] GDPR/CCPA sections complete

### App Store
- [ ] Privacy Policy URL in App Store Connect
- [ ] Website URL in App Store Connect
- [ ] Contact email is valid
- [ ] Support URL is valid
- [ ] Category is appropriate

---

## 🚀 Ready to Submit?

Once all checks are complete:

1. Go to App Store Connect
2. Select your app
3. Click "Prepare for Submission"
4. Add Privacy Policy URL
5. Add Website URL
6. Click "Submit for Review"
7. Apple reviews in 24-48 hours

---

## 📞 Support

If you have questions:
- Check the README.md file for more details
- Verify all placeholder emails are replaced
- Test website locally first
- Ensure HTTPS is enabled

---

## ⏰ Time Breakdown

| Task | Time |
|------|------|
| Update emails | 2 min |
| Add App ID | 1 min |
| Update social links | 1 min |
| Host website | 3 min |
| Test & verify | 2 min |
| **Total** | **9 min** |

You're now ready to submit your app! 🎉

---

**Last Updated:** October 21, 2025
**Document Version:** 1.0
