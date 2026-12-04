// firebase/recommendations/read.js

import { doc, getDoc } from "firebase/firestore";
import { db } from "../config";
import toast from "react-hot-toast";
import { frontendRoadmapData } from "../../constants/frontendRoadmap";

/**
 * Get Roadmap from Firestore
 * Path → users/{uid}
 * Falls back to default frontend roadmap if no data exists
 */
export const getRoadmap = async ({ uid }) => {
  try {
    console.log("UID:", uid);
    if (!uid) throw new Error("User ID is missing");

    // Get user document
    const ref = doc(db, "users", uid);
    const snapshot = await getDoc(ref);

    console.log("Snapshot exists:", snapshot.exists());
    console.log("Data:", snapshot.data());

    // Check if doc exists
    if (!snapshot.exists()) {
      console.log("No user document found, user needs to complete assessment first");
      return null; // Return null instead of static data
    }

    const data = snapshot.data();

    // roadmap stored in recommendations
    if (!data?.recommendations) {
      console.log("Recommendations not generated yet, user needs to complete assessment");
      return null; // Return null instead of static data
    }

    console.log("Returning user recommendations:", data.recommendations);
    return data.recommendations;

  } catch (error) {
    console.error("Error fetching roadmap:", error);
    toast.error("Failed to load roadmap");
    // Return null on error to show personalized message
    return null;
  }
};