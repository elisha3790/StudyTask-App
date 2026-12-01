// To enable Google Sign-In:
// 1. Go to https://console.cloud.google.com/apis/credentials
// 2. Create a Web OAuth 2.0 Client ID
// 3. Add redirect URI: https://auth.expo.io/@YOUR_EXPO_USERNAME/studytask
// 4. Paste the Client ID below
// 5. Run: npx expo install expo-auth-session expo-web-browser expo-crypto

export const GoogleAuth = {
  // Get this from Google Cloud Console → APIs & Services → Credentials
  // Web client ID (required for the auth flow)
  clientId: '',

  // iOS client ID (optional, for native iOS apps)
  iosClientId: '',

  // Android client ID (optional, for native Android apps)
  androidClientId: '',
};
