const DATABASE_NAME = "music-ki-duniya";
const STORE_NAME = "uploaded-videos";

const openDatabase = () => new Promise((resolve, reject) => {
  const request = indexedDB.open(DATABASE_NAME, 1);
  request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME, { keyPath: "id" });
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

const requestResult = (request) => new Promise((resolve, reject) => {
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

export async function saveUploadedVideo(video, file) {
  const database = await openDatabase();
  const savedVideo = { ...video, videoUrl: file ? "" : video.videoUrl, localFile: Boolean(file), file };
  await requestResult(database.transaction(STORE_NAME, "readwrite").objectStore(STORE_NAME).put(savedVideo));
  database.close();
}

export async function loadUploadedVideos() {
  const database = await openDatabase();
  const videos = await requestResult(database.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).getAll());
  database.close();
  return videos.map(({ file, localFile, ...video }) => ({ ...video, videoUrl: localFile && file ? URL.createObjectURL(file) : video.videoUrl }));
}

export async function removeUploadedVideo(id) {
  const database = await openDatabase();
  await requestResult(database.transaction(STORE_NAME, "readwrite").objectStore(STORE_NAME).delete(id));
  database.close();
}
