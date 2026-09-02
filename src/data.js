const youtubeThumbnail = (id) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

const sampleComments = [
  { id: "c1", user: "Ayesha", text: "Beautiful lyrics and such a calming voice." },
  { id: "c2", user: "Hamza", text: "This is going straight into my playlist." },
  { id: "c3", user: "Sara", text: "The lyrics feel more meaningful every time." },
];

export const initialVideos = [
  { id: "1", title: "Agar Tum Saath Ho — Lyrical", channelName: "T-Series", views: "55M", uploadedAt: "10 years ago", duration: "05:41", category: "Sad", thumbnail: youtubeThumbnail("fQlhzY5UH6s"), videoUrl: "https://www.youtube.com/watch?v=fQlhzY5UH6s", description: "Lyrical version of the soulful sad song from Tamasha." },
  { id: "2", title: "Channa Mereya — Lyrical", channelName: "Sony Music India", views: "26M", uploadedAt: "1 year ago", duration: "03:50", category: "Heartbreak", thumbnail: youtubeThumbnail("jglVv0JfZUc"), videoUrl: "https://www.youtube.com/watch?v=jglVv0JfZUc", description: "Lyrical version of Arijit Singh's heartfelt song from Ae Dil Hai Mushkil." },
  { id: "3", title: "Tujhe Bhula Diya — Lyrical", channelName: "T-Series", views: "13M", uploadedAt: "12 years ago", duration: "04:39", category: "Sad", thumbnail: youtubeThumbnail("Gh5wHtqW9Ek"), videoUrl: "https://www.youtube.com/watch?v=Gh5wHtqW9Ek", description: "Official lyrical version from Anjaana Anjaani." },
  { id: "4", title: "Hamari Adhuri Kahani — Lyrical", channelName: "JEET GANNGULI OFFICIAL", views: "64M", uploadedAt: "11 years ago", duration: "06:39", category: "Heartbreak", thumbnail: youtubeThumbnail("SwzCJ_MV-AQ"), videoUrl: "https://www.youtube.com/watch?v=SwzCJ_MV-AQ", description: "Lyrical title track of Hamari Adhuri Kahani, performed by Arijit Singh." },
  { id: "5", title: "Tum Hi Ho — Lyrical", channelName: "T-Series", views: "2B", uploadedAt: "13 years ago", duration: "04:22", category: "Romantic", thumbnail: youtubeThumbnail("Umqb9KENgmk"), videoUrl: "https://www.youtube.com/watch?v=Umqb9KENgmk", description: "Lyrical version of the emotional ballad from Aashiqui 2." },
  { id: "6", title: "Phir Bhi Tumko Chaahunga — Lyrical", channelName: "Zee Music Company", views: "1B", uploadedAt: "9 years ago", duration: "06:51", category: "Romantic", thumbnail: youtubeThumbnail("_iktURk0X-A"), videoUrl: "https://www.youtube.com/watch?v=_iktURk0X-A", description: "Lyrical version of the moving love song from Half Girlfriend." },
  { id: "7", title: "Tum Se Hi — Lyrical", channelName: "T-Series", views: "358M", uploadedAt: "6 years ago", duration: "05:22", category: "Romantic", thumbnail: youtubeThumbnail("Cb6wuzOurPc"), videoUrl: "https://www.youtube.com/watch?v=Cb6wuzOurPc", description: "Official, clean lyrical video from Jab We Met, sung by Mohit Chauhan." },
  { id: "8", title: "Khairiyat — Lyrical", channelName: "T-Series", views: "275M", uploadedAt: "7 years ago", duration: "04:40", category: "Sad", thumbnail: youtubeThumbnail("9-AKLAfpjrI"), videoUrl: "https://www.youtube.com/watch?v=9-AKLAfpjrI", description: "Official, clean lyrical video from Chhichhore, sung by Arijit Singh." },
  { id: "9", title: "Hawayein — Lyrical", channelName: "Sony Music India", views: "592M", uploadedAt: "9 years ago", duration: "04:50", category: "Romantic", thumbnail: youtubeThumbnail("cYOB941gyXI"), videoUrl: "https://www.youtube.com/watch?v=cYOB941gyXI", description: "Official clean lyrical video from Jab Harry Met Sejal, sung by Arijit Singh." },
  { id: "10", title: "Tera Yaar Hoon Main — Lyrical", channelName: "T-Series", views: "1B", uploadedAt: "8 years ago", duration: "04:24", category: "Heartbreak", thumbnail: youtubeThumbnail("EatzcaVJRMs"), videoUrl: "https://www.youtube.com/watch?v=EatzcaVJRMs", description: "A heartfelt lyrical song about friendship and separation." },
].map((video, index) => ({
  ...video,
  likes: 1200 + index * 1837,
  subscribers: `${(0.8 + index * 0.37).toFixed(1)}M subscribers`,
  comments: sampleComments.map((comment) => ({ ...comment, id: `${video.id}-${comment.id}` })),
}));
