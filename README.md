# 🎯 Netflix Hunter - Educational Phishing Demo

> ⚠️ **FOR EDUCATIONAL PURPOSES ONLY**
> 
> This project is designed for cybersecurity education and awareness training.
> **DO NOT use this tool for illegal activities or without proper authorization.**

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup Instructions](#setup-instructions)
- [Telegram Bot Setup](#telegram-bot-setup)
- [Deployment to Netlify](#deployment-to-netlify)
- [How It Works](#how-it-works)
- [Data Collected](#data-collected)
- [Educational Use](#educational-use)
- [Legal Disclaimer](#legal-disclaimer)

## 🎓 Overview

Netflix Hunter is an educational phishing demonstration tool designed to teach cybersecurity concepts. It simulates a fake Netflix "Free Premium" campaign to demonstrate how phishing attacks work and what data can be collected from unsuspecting users.

**Key Learning Points:**
- How phishing campaigns are structured
- What information can be collected through browsers
- The importance of verifying website authenticity
- Understanding browser permissions (camera, location)
- Social engineering tactics

## ✨ Features

### User Interface
- 🎨 Netflix-style landing page with fake "Free Premium" offer
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚠️ Educational warning overlay on page load
- 🎭 Professional design to demonstrate real phishing tactics

### Data Collection
- 👤 **Personal Information**: Name, email, phone, birth date, address
- 💻 **Device Information**: Browser, OS, platform, screen resolution, CPU cores
- 🌍 **Location Data**: GPS coordinates, address, map link
- 📸 **Camera Access**: Captures 3 photos from front camera
- 🕒 **Timestamps**: All activities timestamped
- 🌐 **Network Info**: Connection type, timezone, language

### Backend & Integration
- ⚡ **Serverless Functions**: Netlify Functions (no traditional backend needed)
- 📱 **Telegram Integration**: All data sent directly to your Telegram
- 🖼️ **Photo Uploads**: Camera photos sent as Telegram images
- 📊 **Formatted Reports**: Clean, organized data presentation

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (Vanilla)
- **Backend**: Netlify Functions (Node.js)
- **Deployment**: Netlify (Static Site + Serverless)
- **Integration**: Telegram Bot API
- **APIs Used**:
  - Geolocation API
  - MediaDevices API (Camera)
  - OpenStreetMap Nominatim (Reverse Geocoding)

## 📦 Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- Netlify account (free tier is sufficient)
- Telegram account

### 1. Clone/Download This Project

```bash
# If you have this as a zip file, extract it
# Or clone from repository
git clone <your-repo-url>
cd netflix-hunter
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure Environment Variables

```bash
# Copy the example environment file
cp .env.example .env
```

Then edit `.env` file with your Telegram credentials (see next section).

## 🤖 Telegram Bot Setup

Follow these steps to create your Telegram Bot and get the required credentials:

### Step 1: Create a Telegram Bot

1. Open Telegram app
2. Search for **@BotFather** (official Telegram bot)
3. Start a chat and send: `/newbot`
4. Follow the instructions:
   - Choose a name for your bot (e.g., "Netflix Hunter Bot")
   - Choose a username (must end with 'bot', e.g., "netflix_hunter_bot")
5. **Save the Bot Token** - you'll receive something like:
   ```
   1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
   ```

### Step 2: Get Your Chat ID

**Method A: Using @userinfobot (Easiest)**
1. Search for **@userinfobot** in Telegram
2. Start a chat
3. It will automatically send your User ID
4. **Save this number** (e.g., 123456789)

**Method B: Using @get_id_bot**
1. Search for **@get_id_bot** in Telegram
2. Start a chat
3. Send any message
4. It will reply with your Chat ID

**Method C: Manual method**
1. Start a chat with your bot (search for the username you created)
2. Send any message to your bot (e.g., "/start")
3. Open this URL in browser (replace YOUR_BOT_TOKEN):
   ```
   https://api.telegram.org/botYOUR_BOT_TOKEN/getUpdates
   ```
4. Look for "chat":{"id":123456789} in the response
5. That number is your Chat ID

### Step 3: Add Credentials to .env File

Open the `.env` file and add your credentials:

```env
TELEGRAM_BOT_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
TELEGRAM_CHAT_ID=123456789
```

**Important:** Replace with your actual values!

### Step 4: Test Your Bot

Send a test message to your bot:
1. Open Telegram
2. Search for your bot username
3. Send "/start" or any message
4. Your bot won't reply yet (it doesn't have to)
5. This ensures the chat is activated

## 🚀 Deployment to Netlify

### Method 1: Netlify CLI (Recommended)

1. **Install Netlify CLI globally:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```
   This will open a browser window to authenticate.

3. **Initialize Netlify in your project:**
   ```bash
   netlify init
   ```
   - Choose "Create & configure a new site"
   - Select your team
   - Choose a site name (or leave blank for auto-generated)
   - Build command: leave empty (press Enter)
   - Publish directory: `public`

4. **Add environment variables to Netlify:**
   ```bash
   netlify env:set TELEGRAM_BOT_TOKEN "your_bot_token_here"
   netlify env:set TELEGRAM_CHAT_ID "your_chat_id_here"
   ```

5. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

6. **Your site is live!** 🎉
   - You'll get a URL like: `https://your-site-name.netlify.app`

### Method 2: Netlify Web Interface

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Go to Netlify Dashboard:**
   - Visit [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and authorize
   - Select your repository

3. **Configure build settings:**
   - Build command: (leave empty)
   - Publish directory: `public`
   - Click "Show advanced" → "New variable"
   - Add environment variables:
     - `TELEGRAM_BOT_TOKEN`: your bot token
     - `TELEGRAM_CHAT_ID`: your chat ID

4. **Deploy site**
   - Click "Deploy site"
   - Wait for deployment to complete
   - Your site is live!

### Method 3: Drag & Drop (Simplest)

1. **Prepare the files:**
   - Create a `.env` file with your credentials
   - Note: You'll need to add env vars through Netlify UI later

2. **Go to Netlify:**
   - Visit [app.netlify.com](https://app.netlify.com)
   - Drag the entire `netflix-hunter` folder into the upload area

3. **Add environment variables:**
   - Go to Site settings → Environment variables
   - Add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`

4. **Redeploy:**
   - Go to Deploys → Trigger deploy → Deploy site

## 🔄 How It Works

### User Flow

1. **Landing Page** (`index.html`)
   - User sees educational warning overlay
   - User dismisses warning and sees "Free Netflix Premium" offer
   - User clicks "Claim Now" button
   - Modal opens with form requesting personal information

2. **Data Collection Form**
   - User fills in: name, email, phone, birth date, address
   - Data saved to browser session storage
   - User redirected to verification page

3. **Verification Page** (`verify.html`)
   - **Step 1**: Request location permission
     - Gets GPS coordinates
     - Converts to address using OpenStreetMap API
     - Generates Google Maps link
   
   - **Step 2**: Request camera permission
     - Activates front camera
     - Takes 3 photos automatically (1.5s intervals)
     - Converts to base64 format
   
   - **Step 3**: Processing
     - Sends all collected data to Netlify Function
     - Function formats data and sends to Telegram
     - Photos sent as separate messages

4. **Success Page** (`success.html`)
   - Shows fake success message
   - Claims account is activated
   - Demonstrates completion of phishing flow

### Backend Flow

```
Browser → Netlify Function → Telegram API → Your Telegram
  ↓
Collects:
  - Personal Info
  - Device Info  
  - Location
  - Photos
```

## 📊 Data Collected

### Personal Information
- Full Name
- Email Address
- Phone Number
- Birth Date
- Home Address

### Device Information
- Browser Name & Version
- Operating System
- Platform (Windows/Mac/Linux/Mobile)
- Screen Resolution
- CPU Cores
- Timezone
- Language Settings
- User Agent String

### Location Data
- Latitude & Longitude
- Accuracy (in meters)
- Full Address (via reverse geocoding)
- Google Maps Link
- Timestamp

### Camera Photos
- 3 photos from front-facing camera
- Timestamp for each photo
- Base64 encoded images

### Network Information
- IP Address (server-side via Netlify)
- Connection Type
- Online Status
- Referrer URL

## 📚 Educational Use

### Recommended Use Cases

1. **Cybersecurity Training**
   - Demonstrate phishing tactics to students
   - Show what data can be collected
   - Teach importance of permission dialogs

2. **Security Awareness**
   - Corporate training sessions
   - University courses
   - Security conferences/workshops

3. **Research**
   - Study phishing effectiveness
   - Analyze user behavior patterns
   - Test security awareness levels

### Best Practices

✅ **DO:**
- Use only in controlled, authorized environments
- Obtain written consent from participants
- Brief participants after demonstration
- Use for educational purposes only
- Keep data confidential and delete after use

❌ **DON'T:**
- Deploy without authorization
- Use against real targets without consent
- Share collected data publicly
- Use for malicious purposes
- Impersonate real Netflix services in production

### Ethical Guidelines

This tool should ONLY be used:
- In educational settings with proper authorization
- For personal learning in isolated environments
- For research with ethical approval
- With full disclosure to all participants

## ⚖️ Legal Disclaimer

**READ CAREFULLY:**

This tool is provided for **EDUCATIONAL PURPOSES ONLY**. The creator(s) and distributor(s) of this tool:

- Do NOT condone or encourage illegal activity
- Are NOT responsible for misuse of this tool
- Do NOT provide legal protection for users
- Are NOT liable for any damages caused by this tool

**Using this tool against individuals without their explicit consent is:**
- Illegal in most jurisdictions
- A violation of privacy laws
- Potentially criminal activity
- Subject to civil and criminal penalties

**By using this tool, you agree to:**
- Use it only for lawful, ethical purposes
- Obtain proper authorization before deployment
- Take full responsibility for your actions
- Comply with all applicable laws and regulations

**Warning:** Phishing is a serious crime. Unauthorized access to computer systems, identity theft, and fraud are prosecutable offenses that can result in significant fines and imprisonment.

## 🛡️ Security Notes

### For Demonstrators

- Always use the educational warning overlay
- Deploy on private URLs when possible
- Use password protection (Netlify has this feature)
- Delete collected data immediately after demonstration
- Never store sensitive data long-term

### For Participants

This demo teaches you to:
- Always verify website URLs
- Be suspicious of "too good to be true" offers
- Check for HTTPS and valid certificates
- Read permission dialogs carefully
- Never give personal info to suspicious sites

## 📞 Support

For educational support or questions:
- Review the documentation thoroughly
- Check Netlify Functions logs for debugging
- Test Telegram bot independently first
- Verify environment variables are set correctly

## 📄 License

MIT License - See LICENSE file for details

**Remember: With great power comes great responsibility. Use this tool ethically and legally.**

---

## 🔧 Troubleshooting

### Telegram Not Receiving Messages

1. **Check Bot Token:**
   ```bash
   curl https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getMe
   ```
   Should return bot information.

2. **Check Chat ID:**
   - Make sure you've sent at least one message to your bot
   - Verify Chat ID is correct (no quotes in .env file)

3. **Check Environment Variables:**
   ```bash
   netlify env:list
   ```

4. **Check Function Logs:**
   ```bash
   netlify functions:log save-data
   ```

### Camera Not Working

- Ensure you're using HTTPS (required for camera access)
- Check browser permissions
- Try different browser (Chrome/Firefox work best)
- Check console for error messages

### Location Not Working

- Ensure location services are enabled
- Grant browser permission when prompted
- Check if VPN is blocking location
- Try on mobile device

### Site Not Deploying

- Check `netlify.toml` configuration
- Verify `public` folder exists with HTML files
- Check Netlify deploy logs for errors
- Ensure Node.js version is compatible (18+)

## 🎯 Testing Locally

To test before deploying:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Start local dev server
netlify dev
```

This will:
- Start local server (usually http://localhost:8888)
- Run Netlify Functions locally
- Use your .env file for environment variables

Test the complete flow locally before deploying to production!

---

**Created for educational purposes in cybersecurity training.**
**Stay safe online! 🔒**
