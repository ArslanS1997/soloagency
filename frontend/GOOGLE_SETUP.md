# Google Calendar Integration Setup

Follow these steps to set up Google Calendar integration with your Agency Tools app.

## 1. Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Calendar API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Calendar API"
   - Click on it and press "Enable"

## 2. Create OAuth2 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth client ID"
3. Configure the consent screen if prompted:
   - Choose "External" for user type
   - Fill in required fields (App name, User support email, Developer contact)
   - Add your email to test users
4. Choose "Web application" as application type
5. Add authorized redirect URIs:
   - `http://localhost:8000/auth/google/callback`
   - `http://127.0.0.1:8000/auth/google/callback`
6. Click "Create"
7. Copy the Client ID and Client Secret

## 3. Configure Environment Variables

1. Copy `env_template.txt` to `.env` in your project root
2. Fill in your Google credentials:
   ```
   GOOGLE_CLIENT_ID=your_client_id_here
   GOOGLE_CLIENT_SECRET=your_client_secret_here
   ```

## 4. Install Dependencies and Run

1. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

2. Start the backend server:
   ```bash
   python app.py
   ```

3. Install frontend dependencies:
   ```bash
   npm install
   ```

4. Start the frontend:
   ```bash
   npm run dev
   ```

## 5. Connect Your Google Account

1. Open the app at `http://localhost:5173`
2. Go to the "Meetings" page
3. Click "Connect Google Calendar"
4. Authorize the app in the popup window
5. Your meetings will automatically sync!

## Features

✅ **Automatic Sync**: Fetches all your upcoming meetings from Google Calendar
✅ **Google Meet Links**: Automatically extracts and displays Google Meet links
✅ **One-Click Join**: Click "Join Meet" to open Google Meet directly
✅ **Meeting Details**: Shows attendees, description, location, and time
✅ **Search & Filter**: Search through your meetings
✅ **Real-time Updates**: Refresh button to sync latest changes

## Troubleshooting

**"Google OAuth2 not configured" error:**
- Make sure your `.env` file has the correct `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
- Restart the backend server after adding environment variables

**Authentication popup blocked:**
- Allow popups for `localhost:5173` in your browser
- Try using incognito/private mode

**No meetings showing:**
- Make sure you have upcoming meetings in your Google Calendar
- Check that the app has permission to read your calendar
- Try clicking the "Refresh" button

**Meet links not appearing:**
- Google Meet links are automatically detected in meeting descriptions, locations, or conference data
- Make sure your meetings were created with Google Meet enabled

## Security Notes

- The app only requests read-only access to your calendar
- Credentials are stored temporarily in memory (not persisted)
- In production, implement proper credential storage and user management
- Consider adding HTTPS for production deployment
