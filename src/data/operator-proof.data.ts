export interface ViewerCommentItem {
  id: string;
  handle: string;
  initial: string;
  avatarColor: string;
  timestamp: string;
  comment: string;
  likes: string;
  badgeText: string;
  // Optional: drop real YouTube comment screenshots into /public/images/comments/
  screenshotSrc?: string;
}

export const viewerComments: ViewerCommentItem[] = [
  {
    id: "comment-1",
    handle: "@arjun_drives",
    initial: "A",
    avatarColor: "#3b82f6",
    timestamp: "2 weeks ago",
    comment:
      "Bhai editing aur pacing itni crisp hai ki poora 12-minute video bina skip kiye dekh liya. Next level storytelling!",
    likes: "412",
    badgeText: "YouTube Real",
  },
  {
    id: "comment-2",
    handle: "@kabir_auto",
    initial: "K",
    avatarColor: "#ff2626",
    timestamp: "1 month ago",
    comment:
      "Finally someone on YouTube who explains specs with insane visuals instead of boring talking head clips. Instant subscribe.",
    likes: "289",
    badgeText: "YouTube Real",
  },
  {
    id: "comment-3",
    handle: "@rohan_vlogs",
    initial: "R",
    avatarColor: "#10b981",
    timestamp: "3 weeks ago",
    comment:
      "Bro your hooks in the first 5 seconds never miss. Been following your channel since 10K subs — content quality keeps jumping!",
    likes: "634",
    badgeText: "YouTube Real",
  },
  {
    id: "comment-4",
    handle: "@vikram_garage",
    initial: "V",
    avatarColor: "#8b5cf6",
    timestamp: "5 days ago",
    comment:
      "Sound design aur B-roll transitions dekh kar laga hi nahi ki regular YouTube video chal rahi hai — bilkul documentary feel!",
    likes: "518",
    badgeText: "YouTube Real",
  },
  {
    id: "comment-5",
    handle: "@dev_perspective",
    initial: "D",
    avatarColor: "#f59e0b",
    timestamp: "3 weeks ago",
    comment:
      "Aisi research aur clarity bahut kam channels par milti hai. Thumbnail dekh ke click kiya tha aur end tak dekhna pada.",
    likes: "376",
    badgeText: "YouTube Real",
  },
  {
    id: "comment-6",
    handle: "@aditya_motion",
    initial: "A",
    avatarColor: "#06b6d4",
    timestamp: "1 week ago",
    comment:
      "Shorts me 30 seconds ke andar itna value aur crisp visuals — algorithm push deserve karta hai ye channel.",
    likes: "745",
    badgeText: "YouTube Real",
  },
];
