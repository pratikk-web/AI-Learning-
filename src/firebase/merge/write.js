import { doc, setDoc, Timestamp, updateDoc, collection, getDocs } from "firebase/firestore"
import { db } from "../config"
import { generateRandomId } from "../utils"

export const createMergeRequest = async ({ courseId, forkedCourseData, forkedCourseId, uid }) => {
    // Validate all required parameters
    if (!courseId) {
        throw new Error("courseId is required - this should be the ORIGINAL course ID");
    }
    if (!forkedCourseData) {
        throw new Error("forkedCourseData is required");
    }
    if (!forkedCourseId) {
        throw new Error("forkedCourseId is required");
    }
    if (!uid) {
        throw new Error("uid is required - must be the user creating the merge request");
    }

    const mergeRequestId = generateRandomId(16);
    const docRef = doc(db, `courses/${courseId}/mergeRequests/${mergeRequestId}`);
    
    try {
        const mergeRequestPayload = {
            ...forkedCourseData,
            forkedCourseId: forkedCourseId,
            mergeRequestId: mergeRequestId,
            createdAt: Timestamp.now(),
            createdBy: uid,
            status: "pending",
            originalCourseId: courseId, // Explicitly store the original course ID
        };

        console.log("Creating merge request with payload:", {
            docPath: `courses/${courseId}/mergeRequests/${mergeRequestId}`,
            forkedCourseId,
            courseId,
            uid,
        });

        await setDoc(docRef, mergeRequestPayload);

        // Update the forked course document to track this merge request
        if (uid && forkedCourseId) {
            try {
                const forkedCourseRef = doc(db, `users/${uid}/forkedCourses/${forkedCourseId}`);
                await updateDoc(forkedCourseRef, {
                    mergeRequestId: mergeRequestId,
                    mergeRequestStatus: "pending",
                    lastMergeRequestCreatedAt: Timestamp.now(),
                });
                console.log("Updated forked course with merge request ID:", mergeRequestId);
            } catch (updateError) {
                console.warn("Failed to update forked course with merge request ID:", updateError);
                // Don't throw - the merge request was created successfully
            }
        }

        console.log("Merge request created successfully:", mergeRequestId);
        return mergeRequestId;
    } catch (error) {
        console.error("Error creating merge request:", {
            courseId,
            forkedCourseId,
            uid,
            error: error.message,
        });
        throw error;
    }
};

// Utility function to debug: get all merge requests for a course
export const getAllMergeRequestsForCourse = async (courseId) => {
    try {
        const mergeRequestsRef = collection(db, `courses/${courseId}/mergeRequests`);
        const snapshot = await getDocs(mergeRequestsRef);
        console.log(`Found ${snapshot.size} merge requests for course ${courseId}`);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error fetching merge requests:", error);
        throw error;
    }
};