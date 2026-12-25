// Photos and videos from the centre's public Google Maps listing (posted by the
// centre and its students). They are copied into /public/maps so the site never
// hotlinks Google and keeps working if the listing changes. Only the real centre
// and its students belong here: no posters or stock images.
//
// To add a photo: drop a JPG into /public/maps (about 2000px wide), add an entry
// to PHOTO, and it appears in the gallery. Everyday additions don't need code:
// upload them at /admin/gallery and they lead the gallery automatically.
import type { CourseContent } from "./course-content";

export type MapsPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Silent MP4. `src` is then its still frame. */
  video?: string;
  /** Length shown on the play button, e.g. "0:15". */
  length?: string;
  /** Date a video first went live on this site, for VideoObject.uploadDate. */
  published?: string;
};

export const PHOTO = {
  frontSteps: {
    src: "/maps/front-steps.jpg",
    width: 2000,
    height: 1500,
    alt: "A large group of students standing on the front steps of the CODE computer centre in Bagdogra, beside its signboard",
    caption: "Students on the front steps",
  },
  trainerClass: {
    src: "/maps/trainer-class.jpg",
    width: 2000,
    height: 1500,
    alt: "A trainer standing at the front of the CODE lab, talking to four students seated at their computers",
    caption: "A trainer explaining before the practice starts",
  },
  labBatch: {
    src: "/maps/lab-batch.jpg",
    width: 2000,
    height: 1500,
    alt: "Six students turning from their computers to face the camera in the CODE lab",
    caption: "A batch at their machines in the lab",
  },
  batchGroup: {
    src: "/maps/batch-group.jpg",
    width: 1400,
    height: 1050,
    alt: "A batch of students standing together with their trainer inside the CODE computer lab in Bagdogra",
    caption: "One batch with their trainer",
  },
  counselling: {
    src: "/maps/counselling.jpg",
    width: 2000,
    height: 1500,
    alt: "Two visitors sitting across the front desk at CODE, talking with the person behind it",
    caption: "Talking it through at the front desk",
  },
  presentation: {
    src: "/maps/presentation.jpg",
    width: 2000,
    height: 1500,
    alt: "A student presenting a slide deck on the lab projector with the lights off",
    caption: "Presenting a slide deck on the lab projector",
  },
  cakeCutting: {
    src: "/maps/cake-cutting.jpg",
    width: 1400,
    height: 1050,
    alt: "Students handing a wrapped gift to their smiling trainer beside a cake on the desk at CODE",
    caption: "A surprise cake and a gift, planned by the students",
  },
  celebration: {
    src: "/maps/students-celebration.jpg",
    width: 1400,
    height: 1050,
    alt: "Students and the trainer gathered around a table with snacks and drinks inside the CODE classroom",
    caption: "Snacks after class with the whole batch",
  },
  shopfrontNight: {
    src: "/maps/shopfront-night.jpg",
    width: 2000,
    height: 1500,
    alt: "The CODE shopfront at night, with its lit signboard listing the courses offered above glass doors",
    caption: "The signboard to look for on Lokenath Nagar Road",
  },
  workstations: {
    src: "/maps/workstations.jpg",
    width: 2000,
    height: 1500,
    alt: "Two computers with keyboards and mice on a long wooden desk against the teal lab wall",
    caption: "Workstations ready for the next batch",
  },
  frontDesk: {
    src: "/maps/front-desk.jpg",
    width: 1200,
    height: 1600,
    alt: "The wooden front desk at CODE with a chair behind it and a high stool in front",
    caption: "The front desk, just inside the door",
  },
  alumniAward: {
    src: "/maps/alumni-award.jpg",
    width: 1400,
    height: 787,
    alt: "CODE's trainer receiving an Alumni Meet 2024 plaque on stage",
    caption: "Our trainer honoured at the Alumni Meet 2024",
  },
} satisfies Record<string, MapsPhoto>;

export const VIDEO = {
  coding: {
    src: "/maps/hero-poster.jpg",
    width: 1920,
    height: 1080,
    alt: "A row of students working at computers in the CODE lab, the nearest one writing code",
    caption: "Inside a coding class",
    video: "/maps/class-coding.mp4",
    length: "0:15",
    published: "2026-12-25T00:00:00+05:30",
  },
  typing: {
    src: "/maps/typing-practice.jpg",
    width: 1920,
    height: 1080,
    alt: "Two students practising typing at computers beside the teal lab wall",
    caption: "Typing practice",
    video: "/maps/typing-practice.mp4",
    length: "0:10",
    published: "2026-12-25T00:00:00+05:30",
  },
} satisfies Record<string, MapsPhoto>;

/** Still from the coding video. Not in the gallery, where the video itself runs. */
export const CODE_SCREEN: MapsPhoto = {
  src: "/maps/code-screen.jpg",
  width: 1920,
  height: 1080,
  alt: "A student at CODE working beside a monitor full of code",
  caption: "Writing code in the lab",
};

export const MAPS_PHOTOS: MapsPhoto[] = Object.values(PHOTO);

/** Everything from the listing, in gallery order. */
export const MAPS_MEDIA: MapsPhoto[] = [
  VIDEO.coding,
  PHOTO.frontSteps,
  PHOTO.trainerClass,
  PHOTO.batchGroup,
  VIDEO.typing,
  PHOTO.labBatch,
  PHOTO.cakeCutting,
  PHOTO.presentation,
  PHOTO.frontDesk,
  PHOTO.counselling,
  PHOTO.celebration,
  PHOTO.shopfrontNight,
  PHOTO.alumniAward,
  PHOTO.workstations,
];

/** One picture per course track, used wherever courses are listed. */
export const TRACK_PHOTO: Record<CourseContent["track"], MapsPhoto> = {
  "Computer Applications": PHOTO.trainerClass,
  "Web Design": CODE_SCREEN,
  Ecommerce: PHOTO.workstations,
  "Digital Marketing": PHOTO.presentation,
  AI: PHOTO.labBatch,
};
