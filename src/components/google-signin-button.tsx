"use client";

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { Button } from "./ui/button";
import { auth } from "@/lib/firebase";

export function GoogleSignInButton() {
  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error signing in with Google: ", error);
    }
  };

  return (
    <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
      <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 111.3 512 0 398.5 0 256S111.3 0 244 0c69.8 0 130.8 28.5 173.4 74.5l-68.2 66.3C298.9 96.5 272.5 84.5 244 84.5c-84.3 0-152.2 68.8-152.2 153.3s67.9 153.3 152.2 153.3c92.2 0 131.3-64.4 136.8-98.2H244v-75h244.1c1.3 8.3 1.9 16.8 1.9 25.8z"></path></svg>
      গুগল দিয়ে সাইন ইন করুন
    </Button>
  );
}
