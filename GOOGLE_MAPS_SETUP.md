# Google Maps API Setup Guide

This guide will walk you through setting up Google Maps Platform APIs for the GeoRemind application.

## Prerequisites

- A Google account
- A credit/debit card for verification (Google provides $200 free monthly credit)

## Step-by-Step Setup

### 1. Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click on the project dropdown at the top of the page
3. Click "New Project"
4. Enter a project name (e.g., "GeoRemind")
5. Click "Create"

### 2. Enable Billing

> [!IMPORTANT]
> While Google requires a payment method, you get **$200 in free monthly credit** which is more than enough for personal use.

1. In the Cloud Console, go to **Billing**
2. Click "Link a billing account" or "Create billing account"
3. Follow the prompts to add your payment information
4. The $200 monthly credit will be automatically applied

### 3. Enable Required APIs

You need to enable three APIs for this application:

1. In the Cloud Console, go to **APIs & Services** > **Library**
2. Search for and enable each of the following:
   - **Places API (New)** - For location search and autocomplete
   - **Geocoding API** - For address-to-coordinates conversion
   - **Maps JavaScript API** - For map services

For each API:
- Click on the API name
- Click the "Enable" button
- Wait for it to be enabled

### 4. Create an API Key

1. Go to **APIs & Services** > **Credentials**
2. Click "Create Credentials" > "API Key"
3. Your API key will be created and displayed
4. **Important:** Click "Restrict Key" to secure it

### 5. Restrict Your API Key (Recommended)

> [!WARNING]
> Unrestricted API keys can be used by anyone, potentially leading to unexpected charges.

#### Application Restrictions:
1. Select "HTTP referrers (web sites)"
2. Add your development URL: `http://localhost:*`
3. Add your production domain when you deploy (e.g., `https://yourdomain.com/*`)

#### API Restrictions:
1. Select "Restrict key"
2. Choose the following APIs:
   - Places API (New)
   - Geocoding API
   - Maps JavaScript API

3. Click "Save"

### 6. Add API Key to Your Application

1. Open the `.env` file in your project root
2. Replace `your_api_key_here` with your actual API key:
   ```
   VITE_GOOGLE_MAPS_API_KEY=AIzaSyC...your_actual_key_here
   ```
3. Save the file
4. **Never commit this file to version control** (it's already in `.gitignore`)

### 7. Restart Development Server

After adding your API key, restart the development server:

```bash
npm run dev
```

## Free Tier Usage Limits

Google provides **$200 in free monthly credit**, which covers:

- **~28,000 autocomplete requests** (Places API: $2.83 per 1,000 requests after free credit)
- **~40,000 geocoding requests** (Geocoding API: $5.00 per 1,000 requests after free credit)
- **~28,000 map loads** (Maps JavaScript API: $7.00 per 1,000 loads after free credit)

For typical personal use, you're unlikely to exceed the free tier.

## Monitoring Usage

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **APIs & Services** > **Dashboard**
3. View your API usage and costs
4. Set up billing alerts to notify you if you approach the free tier limit

## Troubleshooting

### API Key Not Working

1. **Check if APIs are enabled**: Go to APIs & Services > Dashboard
2. **Verify API key restrictions**: Make sure your domain is allowed
3. **Check browser console**: Look for specific error messages
4. **Wait a few minutes**: API key activation can take a few minutes

### "This API project is not authorized to use this API"

- Make sure you've enabled all three required APIs (Places, Geocoding, Maps JavaScript)

### "RefererNotAllowedMapError"

- Your domain is not in the allowed HTTP referrers list
- Add `http://localhost:*` for development

### Billing Issues

- Ensure billing is enabled for your project
- Check that your payment method is valid

## Fallback Mechanism

If Google Maps API is not configured or fails, the application automatically falls back to OpenStreetMap's Nominatim service. This ensures the app continues to work even without a Google API key.

## Security Best Practices

1. ✅ **Never commit `.env` to version control**
2. ✅ **Always restrict your API key** to specific domains
3. ✅ **Monitor your usage** regularly
4. ✅ **Set up billing alerts** in Google Cloud Console
5. ✅ **Rotate your API key** if it's ever exposed

## Need Help?

- [Google Maps Platform Documentation](https://developers.google.com/maps/documentation)
- [Google Maps Platform Support](https://developers.google.com/maps/support)
- [Pricing Calculator](https://mapsplatform.google.com/pricing/)
