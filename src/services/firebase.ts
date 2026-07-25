import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  doc,
  deleteDoc,
  updateDoc,
  onSnapshot,
  query,
  orderBy,
  Firestore,
} from "firebase/firestore";
import { PhotoMemory, GuestWish, FirebaseConfigStatus } from "../types";
import { DEFAULT_PHOTOS, DEFAULT_WISHES } from "../data/defaultData";
import firebaseConfigJson from "@/firebase-applet-config.json";

enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
  };
}

function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
    },
    operationType,
    path,
  };
  console.warn("Firestore Error Info:", JSON.stringify(errInfo));
}

let firebaseApp: FirebaseApp | null = null;
let db: Firestore | null = null;
let isFirebaseReady = false;

// Try initializing Firebase using firebase-applet-config.json
export function initFirebaseService(): FirebaseConfigStatus {
  try {
    if (firebaseConfigJson && firebaseConfigJson.projectId) {
      if (getApps().length > 0) {
        firebaseApp = getApps()[0];
      } else {
        firebaseApp = initializeApp(firebaseConfigJson);
      }

      const dbId = firebaseConfigJson.firestoreDatabaseId;
      if (dbId && dbId !== "(default)") {
        db = getFirestore(firebaseApp, dbId);
      } else {
        db = getFirestore(firebaseApp);
      }

      isFirebaseReady = true;
      return {
        isConfigured: true,
        projectId: firebaseConfigJson.projectId,
        usingFallback: false,
      };
    }
  } catch (e) {
    console.warn("Firebase initialization warning:", e);
  }

  isFirebaseReady = false;
  return { isConfigured: false, usingFallback: true };
}

// Initialize on module load
const configStatus = initFirebaseService();

// LocalStorage Persistence Helpers
const LOCAL_PHOTOS_KEY = "anni_vintage_photos_v1";
const LOCAL_WISHES_KEY = "anni_vintage_wishes_v1";

export function getLocalPhotos(): PhotoMemory[] {
  try {
    const data = localStorage.getItem(LOCAL_PHOTOS_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error("Error reading photos from localStorage", e);
  }
  return DEFAULT_PHOTOS;
}

export function saveLocalPhotos(photos: PhotoMemory[]) {
  try {
    localStorage.setItem(LOCAL_PHOTOS_KEY, JSON.stringify(photos));
  } catch (e) {
    console.error("Error saving photos to localStorage", e);
  }
}

export function getLocalWishes(): GuestWish[] {
  try {
    const data = localStorage.getItem(LOCAL_WISHES_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error("Error reading wishes from localStorage", e);
  }
  return DEFAULT_WISHES;
}

export function saveLocalWishes(wishes: GuestWish[]) {
  try {
    localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(wishes));
  } catch (e) {
    console.error("Error saving wishes to localStorage", e);
  }
}

// Real-time Photo Subscription for multi-device sync
export function subscribePhotos(
  callback: (photos: PhotoMemory[]) => void,
): () => void {
  if (isFirebaseReady && db) {
    const path = "photos";
    try {
      const photosCol = collection(db, path);
      const unsubscribe = onSnapshot(
        photosCol,
        (snapshot) => {
          if (!snapshot.empty) {
            const remotePhotos: PhotoMemory[] = [];
            snapshot.forEach((docSnap) => {
              remotePhotos.push({
                id: docSnap.id,
                ...docSnap.data(),
              } as PhotoMemory);
            });
            saveLocalPhotos(remotePhotos);
            callback(remotePhotos);
          } else {
            // Collection is empty in Firestore, populate default photos if needed
            callback(getLocalPhotos());
          }
        },
        (err) => {
          handleFirestoreError(err, OperationType.LIST, path);
          callback(getLocalPhotos());
        },
      );
      return unsubscribe;
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, path);
    }
  }

  callback(getLocalPhotos());
  return () => {};
}

// Save photo to Firebase Firestore & local state
export async function addPhoto(
  photo: Omit<PhotoMemory, "id">,
): Promise<PhotoMemory> {
  const newId =
    "photo-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4);
  const newPhotoItem: PhotoMemory = {
    id: newId,
    ...photo,
    isFirebase: isFirebaseReady,
  };

  if (isFirebaseReady && db) {
    const path = "photos";
    try {
      const docRef = await addDoc(collection(db, path), {
        title: photo.title,
        caption: photo.caption,
        url: photo.url,
        date: photo.date,
        location: photo.location || "",
        rotation: photo.rotation || 0,
        createdAt: Date.now(),
      });
      newPhotoItem.id = docRef.id;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  }

  const currentLocal = getLocalPhotos();
  const updated = [
    newPhotoItem,
    ...currentLocal.filter((p) => p.id !== newPhotoItem.id),
  ];
  saveLocalPhotos(updated);

  return newPhotoItem;
}

// Delete photo across all devices
export async function removePhoto(id: string): Promise<boolean> {
  if (isFirebaseReady && db) {
    const path = `photos/${id}`;
    try {
      await deleteDoc(doc(db, "photos", id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  }
  const current = getLocalPhotos();
  const updated = current.filter((p) => p.id !== id);
  saveLocalPhotos(updated);
  return true;
}

// Real-time Wish Subscription for multi-device sync
export function subscribeWishes(
  callback: (wishes: GuestWish[]) => void,
): () => void {
  if (isFirebaseReady && db) {
    const path = "wishes";
    try {
      const wishesCol = collection(db, path);
      const unsubscribe = onSnapshot(
        wishesCol,
        (snapshot) => {
          if (!snapshot.empty) {
            const remoteWishes: GuestWish[] = [];
            snapshot.forEach((docSnap) => {
              remoteWishes.push({
                id: docSnap.id,
                ...docSnap.data(),
              } as GuestWish);
            });
            remoteWishes.sort(
              (a, b) => (b.createdAt || 0) - (a.createdAt || 0),
            );
            saveLocalWishes(remoteWishes);
            callback(remoteWishes);
          } else {
            callback(getLocalWishes());
          }
        },
        (err) => {
          handleFirestoreError(err, OperationType.LIST, path);
          callback(getLocalWishes());
        },
      );
      return unsubscribe;
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, path);
    }
  }

  callback(getLocalWishes());
  return () => {};
}

// Add Wish
export async function addWish(
  wishData: Omit<GuestWish, "id" | "createdAt" | "likes">,
): Promise<GuestWish> {
  const newWish: GuestWish = {
    id: "wish-" + Date.now(),
    ...wishData,
    createdAt: Date.now(),
    likes: 0,
  };

  if (isFirebaseReady && db) {
    const path = "wishes";
    try {
      const docRef = await addDoc(collection(db, path), {
        senderName: newWish.senderName,
        message: newWish.message,
        date: newWish.date,
        createdAt: newWish.createdAt,
        likes: 0,
        sealColor: newWish.sealColor || "burgundy",
      });
      newWish.id = docRef.id;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  }

  const current = getLocalWishes();
  const updated = [newWish, ...current];
  saveLocalWishes(updated);
  return newWish;
}

// Like Wish across all devices
export async function likeWish(
  id: string,
  currentLikes: number,
): Promise<number> {
  const newLikes = currentLikes + 1;
  if (isFirebaseReady && db) {
    const path = `wishes/${id}`;
    try {
      await updateDoc(doc(db, "wishes", id), { likes: newLikes });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  }
  const current = getLocalWishes();
  const updated = current.map((w) =>
    w.id === id ? { ...w, likes: newLikes } : w,
  );
  saveLocalWishes(updated);
  return newLikes;
}

export function getFirebaseStatus(): FirebaseConfigStatus {
  return configStatus;
}
