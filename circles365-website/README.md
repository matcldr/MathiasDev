# Circles365 Website

A professional website for the Circles365 iOS app with complete legal compliance documentation including Privacy Policy and Terms of Service.

## Files Included

### Core Pages
- **index.html** - Main homepage with features, how it works, FAQ, and download section
- **privacy.html** - Comprehensive Privacy Policy compliant with GDPR, CCPA, and other regulations
- **terms.html** - Terms of Service covering usage, data handling, and liability
- **contact.html** - Contact page with support information and contact form

### Styling
- **styles.css** - Main stylesheet with responsive design for all devices
- **legal.css** - Additional styling for legal pages and contact form

## Getting Started

### Local Testing
1. Open `index.html` in your web browser to view the homepage
2. All pages are fully functional locally without a server

### Deployment Options

#### Option 1: GitHub Pages (Free)
1. Create a new GitHub repository named `circles365-website`
2. Clone this folder into that repository
3. Push to GitHub
4. Go to repository Settings → Pages
5. Select "main" branch as source
6. Your site will be live at `https://yourusername.github.io/circles365-website`

#### Option 2: Custom Domain Hosting
Popular options:
- **Netlify** (Free, drag & drop deployment)
- **Vercel** (Free, Git-based deployment)
- **Traditional Hosting** (GoDaddy, Bluehost, etc.)

#### Option 3: AWS S3 + CloudFront
1. Upload files to S3 bucket
2. Configure CloudFront CDN
3. Add your domain via Route 53

### Mobile Responsiveness
The website is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## Customization

### Before Submitting to App Store

#### 1. **Update Contact Information**
Replace placeholder email addresses with your actual contact details:
- Search for `support@circles365.app` → Replace with your email
- Search for `legal@circles365.app` → Replace with your email
- Search for `bugs@circles365.app` → Replace with your email
- Search for `features@circles365.app` → Replace with your email

#### 2. **Add Your App ID**
In `index.html`, find the App Store link:
```html
<a href="https://apps.apple.com/app/circles365/[YOUR_APP_ID]" ...
```
Replace `[YOUR_APP_ID]` with your actual App Store ID (numeric)

#### 3. **Update Company Information**
- Add your company address in contact.html
- Update your company name if different from "Circles365"
- Add your website URL throughout

#### 4. **Update Links**
- Social media links in footer (Twitter, Instagram)
- Any external resource links
- Legal contact information for GDPR/CCPA requests

#### 5. **Customize Branding**
Modify colors in `styles.css`:
```css
:root {
    --primary-color: #007AFF;      /* Change app primary color */
    --secondary-color: #5856D6;    /* Change app secondary color */
    --text-dark: #1D1D1D;
    --text-light: #666666;
    --bg-light: #F9F9F9;
}
```

#### 6. **App Store Requirements Checklist**

✅ **Privacy Policy**
- Complies with App Store requirements
- Clearly explains data collection and storage
- Mentions location services, photos, and iCloud sync
- Includes GDPR and CCPA compliance info
- Provides contact information for privacy requests

✅ **Terms of Service**
- Covers app usage restrictions
- Explains liability limitations
- Describes data handling practices
- Includes dispute resolution information

✅ **Contact Information**
- Support email address
- Bug report contact
- Privacy/legal contact for compliance
- Feature request contact

## App Store Submission Checklist

Before submitting your app, ensure:

1. **Privacy Policy Link**
   - [ ] Privacy policy is accessible on your website
   - [ ] URL is added to App Store Connect
   - [ ] Policy covers iOS-specific permissions
   - [ ] Policy mentions iCloud sync, location, photos

2. **Terms of Service Link** (Optional but recommended)
   - [ ] Terms are on your website
   - [ ] URL is ready if needed

3. **Contact Information**
   - [ ] Support email is functional
   - [ ] Privacy contact email is available
   - [ ] Contact page is complete

4. **Legal Compliance**
   - [ ] Privacy policy addresses GDPR (if serving EU users)
   - [ ] Privacy policy addresses CCPA (if serving California users)
   - [ ] All user rights are explained
   - [ ] Data deletion process is clear

5. **Technical Requirements**
   - [ ] Website is HTTPS-enabled
   - [ ] Website is mobile-responsive
   - [ ] All links are functional
   - [ ] Pages load quickly

## Hosting Your Privacy Policy

### Method 1: Use This Website
Host the entire website including privacy policy

### Method 2: Just Privacy Policy on App Store
If you have your own website:
1. Copy contents of privacy.html to your site
2. Add the URL to App Store Connect

## GDPR & CCPA Compliance

Your website includes compliance sections for:
- **GDPR** (European Union) - Right to access, deletion, portability, etc.
- **CCPA** (California) - Consumer privacy rights
- **General GDPR/CCPA Request Process** with 30-day response time

## SEO Optimization

The website includes:
- Meta descriptions
- Keywords in metadata
- Mobile-friendly design
- Fast loading times
- Semantic HTML structure

## Browser Compatibility

Works on:
- Chrome/Chromium (latest versions)
- Safari (iOS 14+)
- Firefox (latest versions)
- Edge (latest versions)

## Security

- No external dependencies required
- Pure HTML/CSS (JavaScript only for contact form)
- Can be served over HTTPS
- No sensitive data stored locally
- Contact form uses mailto (optional backend not required)

## Maintenance

### Regular Updates
- Review privacy policy annually
- Update terms if app features change
- Keep contact information current
- Review for regulatory changes

### Important Notes
- This privacy policy is tailored for Circles365 app features
- Ensure all statements match your actual app behavior
- Test all links before submission
- Verify email addresses work

## Support

If you need to modify:
1. **Legal requirements** - Consult with legal counsel
2. **Technical issues** - Review CSS classes and HTML structure
3. **SEO** - Update meta descriptions and keywords
4. **Contact form** - Ensure receiving email address works

## Next Steps

1. Customize all placeholder information
2. Test all links and email addresses
3. Host the website on your domain
4. Add privacy policy URL to App Store Connect
5. Submit your app with confidence!

## Important Reminders

⚠️ **Before App Store Submission:**
- [ ] All email addresses are updated
- [ ] Privacy policy matches your app's actual behavior
- [ ] Terms of Service is complete and accurate
- [ ] Website is live and accessible
- [ ] All links work correctly
- [ ] Contact form is tested (or removed if not needed)

## License

This website template is provided for use with Circles365 app submission. Customize for your app as needed.

---

**Last Updated:** October 21, 2025
**Privacy Policy Version:** 1.0
**Terms of Service Version:** 1.0
