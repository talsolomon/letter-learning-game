import { initializeApp, getApps, FirebaseApp } from 'firebase/app'
import { getInstallations, Installations } from 'firebase/installations'

// Firebase configuration
// Replace these with your actual Firebase config values
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
}

// Initialize Firebase
let app: FirebaseApp
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig)
} else {
  app = getApps()[0]
}

// Get Firebase Installations instance
let installations: Installations | null = null

export const getFirebaseInstallations = (): Installations => {
  if (typeof window === 'undefined') {
    throw new Error('Firebase Installations can only be used on the client side')
  }
  
  if (!installations) {
    installations = getInstallations(app)
  }
  
  return installations
}

export default app

