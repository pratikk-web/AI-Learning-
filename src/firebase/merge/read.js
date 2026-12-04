import { collection, query, onSnapshot, doc, orderBy } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";
import { db } from "../config";

export function useMergeRequests({ courseId }) {
  const { data, error } = useSWRSubscription(
    ["mergeRequests", courseId],
    ([, courseId], { next }) => {
      if (!courseId) {
        console.warn("useMergeRequests: courseId is missing");
        return;
      }

      console.log("Fetching merge requests for course:", courseId);

      const collectionRef = query(collection(db, `courses/${courseId}/mergeRequests`), orderBy("createdAt", "desc"));

      const unsub = onSnapshot(
        collectionRef,
        (snapshot) => {
          console.log(`Merge requests snapshot for ${courseId}:`, snapshot.size, "documents");
          next(
            null,
            snapshot.empty ? null : snapshot.docs.map((snap) => {
              console.log("Merge request found:", snap.id, snap.data());
              return { id: snap.id, ...snap.data() };
            })
          );
        },
        (error) => {
          console.error("Error fetching merge requests for course", courseId, ":", error);
          next(error, null);
        }
      );

      return () => unsub();
    }
  );

  return { data, error, isLoading: data === undefined };
}



export function useMergeRequest({ courseId, mergeRequestId }) {
  const { data, error } = useSWRSubscription(
    ["mergeRequest", courseId, mergeRequestId],
    ([, courseId, mergeRequestId], { next }) => {
      if (!courseId || !mergeRequestId) return;

      const docRef = doc(db, `courses/${courseId}/mergeRequests/${mergeRequestId}`);

      const unsub = onSnapshot(
        docRef,
        (snapshot) => {
          next(null, snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null);
        },
        (error) => next(error, null)
      );

      return () => unsub();
    }
  );

  return { data, error, isLoading: data === undefined };
}
