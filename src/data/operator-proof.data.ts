export interface ViewerCommentItem {
  id: string;
  handle: string;
  initial: string;
  avatarShade: string;
  timestamp: string;
  comment: string;
  likes: string;
  screenshotSrc?: string;
}

export const viewerComments: ViewerCommentItem[] = [
  {
    id: "comment-1",
    handle: "@arjun_drives",
    initial: "A",
    avatarShade: "#2a2a2f",
    timestamp: "2 weeks ago",
    comment:
      "Bhai editing aur pacing itni crisp hai ki poora 12-minute video bina skip kiye dekh liya. Next level storytelling!",
    likes: "412",
  },
  {
    id: "comment-2",
    handle: "@kabir_auto",
    initial: "K",
    avatarShade: "#25252a",
    timestamp: "1 month ago",
    comment:
      "Finally someone on YouTube who explains specs with insane visuals instead of boring talking head clips. Instant subscribe.",
    likes: "289",
  },
  {
    id: "comment-3",
    handle: "@rohan_vlogs",
    initial: "R",
    avatarShade: "#2d2d32",
    timestamp: "3 weeks ago",
    comment:
      "Bro your hooks in the first 5 seconds never miss. Been following since 10K subs — quality keeps jumping!",
    likes: "634",
  },
  {
    id: "comment-4",
    handle: "@vikram_garage",
    initial: "V",
    avatarShade: "#27272c",
    timestamp: "5 days ago",
    comment:
      "Sound design aur B-roll transitions dekh kar laga hi nahi ki regular video chal rahi hai — bilkul documentary feel!",
    likes: "518",
  },
  {
    id: "comment-5",
    handle: "@dev_perspective",
    initial: "D",
    avatarShade: "#2b2b30",
    timestamp: "3 weeks ago",
    comment:
      "Aisi research aur clarity bahut kam channels par milti hai. Thumbnail dekh ke click kiya tha aur end tak dekhna pada.",
    likes: "376",
  },
  {
    id: "comment-6",
    handle: "@aditya_motion",
    initial: "A",
    avatarShade: "#28282d",
    timestamp: "1 week ago",
    comment:
      "Shorts me 30 seconds ke andar itna value aur crisp visuals — algorithm push deserve karta hai ye channel.",
    likes: "745",
  },
  {
    id: "comment-7",
    handle: "@siddharth_ev",
    initial: "S",
    avatarShade: "#2e2e34",
    timestamp: "4 days ago",
    comment:
      "Editing flow aur retention hook dono on point hai bhai. Pura short loop kar diya maine.",
    likes: "194",
  },
  {
    id: "comment-8",
    handle: "@rahul_techspec",
    initial: "R",
    avatarShade: "#26262b",
    timestamp: "2 months ago",
    comment:
      "Title aur explanation itna clean tha ki click karte hi video end tak dekha.",
    likes: "312",
  },
  {
    id: "comment-9",
    handle: "@tanya_creates",
    initial: "T",
    avatarShade: "#2c2c31",
    timestamp: "6 days ago",
    comment:
      "Voice pacing aur visual cutaways ka sync bahut hi smooth laga. Keep posting!",
    likes: "158",
  },
  {
    id: "comment-10",
    handle: "@manav_wheels",
    initial: "M",
    avatarShade: "#29292e",
    timestamp: "3 weeks ago",
    comment:
      "Koi faltu filler nahi, seedha point pe baat aur solid research.",
    likes: "467",
  },
  {
    id: "comment-11",
    handle: "@nikhil_rev",
    initial: "N",
    avatarShade: "#2d2d32",
    timestamp: "1 week ago",
    comment:
      "Pehle 3 second ka visual hook aur sound effect ne sach me rok liya.",
    likes: "283",
  },
  {
    id: "comment-12",
    handle: "@prateek_talks",
    initial: "P",
    avatarShade: "#27272c",
    timestamp: "12 days ago",
    comment:
      "Har video mein script structure aur clarity aur better hoti ja rahi hai.",
    likes: "229",
  },
];
