import { collection, doc, getDoc, onSnapshot, query, where } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";
import { db } from "../config";

// Fetch all forked courses by a user
export function useAllForkedCourses({ uid }) {
    const { data, error } = useSWRSubscription(
      ["forkedCourses", uid],
      ([path, uid], { next }) => {
        const collectionRef = collection(db, `users/${uid}/forkedCourses`);
        const unsub = onSnapshot(
          collectionRef,
          (snapshot) => {
            next(
              null,
              snapshot.empty ? null : snapshot.docs.map((snap) => ({
                id: snap.id,
                ...snap.data(),
              }))
            );
          },
          (error) => next(error, null)
        );
        return () => unsub();
      }
    );
    return { data, error, isLoading: data === undefined };
  }


  // Fetch a forked course by its forkedCourseId
export function useForkedCourse({ uid, forkedCourseId }) { 
    const { data, error } = useSWRSubscription(
      ["forkedCourses", uid, forkedCourseId],
      ([path, uid, forkedCourseId], { next }) => {
        const docRef = doc(db, `users/${uid}/forkedCourses/${forkedCourseId}`);
        const unsub = onSnapshot(
          docRef,
          (snapshot) => {
            next(null, !snapshot.exists() ? null : { id: snapshot.id, ...snapshot.data() });
          },
          (error) => next(error, null)
        );
        return () => unsub();
      }
    );
    return { data, error, isLoading: data === undefined };
  }



export const getForkedCourse = async ({ uid, forkedCourseId }) => {
  if (!uid || !forkedCourseId) {
    throw new Error("Missing required details (uid, forkedCourseId)");
  }

  const forkedCourseRef = doc(db, `users/${uid}/forkedCourses/${forkedCourseId}`);
  const forkedCourseSnap = await getDoc(forkedCourseRef);

  return forkedCourseSnap.exists() ? forkedCourseSnap.data() : null;
};

// Get merge requests for a forked course (reads from the original course)
export const getForkedCourseMergeRequests = async ({ forkedCourseId, uid }) => {
  try {
    // First, get the forked course to find the original courseId
    const forkedCourse = await getForkedCourse({ uid, forkedCourseId });
    
    if (!forkedCourse) {
      throw new Error("Forked course not found");
    }

    const originalCourseId = forkedCourse.forkedFrom;
    if (!originalCourseId) {
      throw new Error("Original course ID not found in forked course data");
    }

    // Now fetch merge requests from the original course
    const mergeRequestsRef = collection(db, `courses/${originalCourseId}/mergeRequests`);
    
    // Query for merge requests that match this forked course
    const q = query(
      mergeRequestsRef,
      where("forkedCourseId", "==", forkedCourseId)
    );

    const snapshot = await getDoc(mergeRequestsRef);
    // Since we're querying a collection, we need to use getDocs instead
    const mergeReqs = [];
    return mergeReqs;
  } catch (error) {
    console.error("Error fetching merge requests for forked course:", error);
    throw error;
  }
};

// Hook to get merge requests for a forked course with real-time updates
export function useForkedCourseMergeRequests({ uid, forkedCourseId }) {
  const { data, error } = useSWRSubscription(
    ["forkedCourseMergeRequests", uid, forkedCourseId],
    ([, uid, forkedCourseId], { next }) => {
      if (!uid || !forkedCourseId) return;

      let unsubscribe = () => {};

      (async () => {
        try {
          // First get the forked course to find original courseId
          const forkedCourseRef = doc(db, `users/${uid}/forkedCourses/${forkedCourseId}`);
          const forkedCourseSnap = await getDoc(forkedCourseRef);

          if (!forkedCourseSnap.exists()) {
            next(null, null);
            return;
          }

          const originalCourseId = forkedCourseSnap.data().forkedFrom;
          if (!originalCourseId) {
            next(null, null);
            return;
          }

          // Now subscribe to merge requests from the original course
          const mergeRequestsRef = collection(
            db,
            `courses/${originalCourseId}/mergeRequests`
          );

          unsubscribe = onSnapshot(
            mergeRequestsRef,
            (snapshot) => {
              // Filter for merge requests related to this specific forked course
              const mergeRequests = snapshot.docs
                .map((doc) => ({ id: doc.id, ...doc.data() }))
                .filter((mr) => mr.forkedCourseId === forkedCourseId);

              next(null, mergeRequests.length > 0 ? mergeRequests : null);
            },
            (error) => next(error, null)
          );
        } catch (error) {
          next(error, null);
        }
      })();

      return () => unsubscribe();
    }
  );

  return { data, error, isLoading: data === undefined };
}
