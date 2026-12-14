
import fishermanImage from './assets/fisherman.jpg'

export const profile = {
  name: 'Fragments of Time',
  email: 'mohamedkabash102@gmail.com', // 
  youtube: 'https://www.youtube.com/@Mohamed_ibrahim102',
  instagram: 'https://www.instagram.com/mohamed.soliman102/',
  showReferenceNotice: false, 
  introduction: "I don't always know why I take certain pictures. Sometimes it's the light, sometimes a passing moment, sometimes something I can't quite explain.I don't remember them in any particular order. Some moments simply stayed with me, while others almost passed unnoticed.These are brief glimpses of beauty I happened to notice along the way.",
  about: "I like looking in places where there doesn't seem to be much to see. Usually there isn't, and I go on walking. Sometimes I take a picture. Weeks later, I come across it and remember something just outside the frame. Other times I remember nothing at all, but I keep the picture anyway.",
  experience: '',
  tools: '',
  software: '',
}

export const archiveDescription = 'A visual diary of things I happened to notice, kept in no particular order.'
export const archiveHeading = 'In No Particular Order'
export const pageTitles = {
  photography: 'Still Moments',
  movingImages: 'Moving Moments',
  films: 'Little Films',
  about: 'A Few Words',
}

export type Frame = {
  src: string
  alt: string
  width: number
  height: number
}

function reference(file: string, alt: string, width: number, height: number): Frame {
  return { src: `/media/${file}`, alt, width, height }
}


export const hero = reference('DSCN0388.jpg', 'Clouds above a fading sunset on a rocky coast', 2200, 1467)
export const aboutFrame = reference('FB_IMG_1758310351354.jpg', 'Personal portrait', 1400, 933)
const seaside = reference('IMG_7866.JPG', 'The sun glistening over the water', 1600, 1067)
const city = reference('cairo-night.jpg', 'Traffic and reflections between tall city buildings at dusk', 1800, 2251)
const fisherman: Frame = {
  src: fishermanImage,
  alt: 'A fisherman casting his net into the water',
  width: 1400,
  height: 933,
}

export type Work = {
  id: string
  title: string
  category: string
  frame: Frame
  description?: string
  year?: string
  location?: string
  youtube?: string
}

export const photoGroups = ['People and Distance', 'Light Finding Its Way', 'Things Noticed Along the Way'] as const
const [people, light, noticed] = photoGroups

type PhotoEntry = {
  originalFilename: string
  contactSheetFilename: string
  title: string
  category: typeof photoGroups[number]
  alt: string
  previewSize: [width: number, height: number]
  description?: string
  emphasis?: boolean
  original?: Frame
}


const photoEntries: PhotoEntry[] = [
  { originalFilename: 'DSCN0319', contactSheetFilename: 'DSCN0319.JPG', title: 'At the Edge', category: people, alt: 'A small figure stands on a rocky ledge overlooking the sea', previewSize: [244, 158], emphasis: true, description: "I don't know how long I stood there." },
  { originalFilename: 'RSCN0391', contactSheetFilename: 'RSCN0391.jpg', title: 'The Bright Side Of The Moon', category: noticed, alt: 'The lit side of the moon against a black sky', previewSize: [244, 184] },
  { originalFilename: 'FB_IMG_1764603643293', contactSheetFilename: 'FB_IMG_1764603643293.jpg', title: 'Broken Crowns', category: noticed, alt: 'Bare branches and their shadows cross an illuminated stone wall', previewSize: [244, 244] },
  { originalFilename: 'DSCN0339', contactSheetFilename: 'DSCN0339.jpg', title: 'The Last Red', category: people, alt: 'A standing silhouette and a small red sun above the horizon', previewSize: [244, 183] },
  { originalFilename: 'PicsArt_08-06-03.23.19', contactSheetFilename: 'PicsArt_08-06-03.23.19.jpg', title: 'Through the Rock', category: light, alt: 'A coastal rock opening frames the sea and a small sun', previewSize: [244, 184], emphasis: true, description: 'There was a little light left.' },
  { originalFilename: 'FB_IMG_1764603640256', contactSheetFilename: 'FB_IMG_1764603640256.jpg', title: 'A Boat', category: noticed, alt: 'A small boat on still water under a pastel sky', previewSize: [244, 244] },
  { originalFilename: 'DSCN0388', contactSheetFilename: 'DSCN0388.jpg', title: 'For a Moment', category: light, alt: 'Bright sunlight breaks through dark clouds above the sea', previewSize: [183, 244] },
  { originalFilename: 'IMG_7866', contactSheetFilename: 'IMG_7866.JPG', title: 'The Wet Sand', category: light, alt: 'Sunset reflected on wet sand beside a diagonal shoreline', previewSize: [183, 224] },
  { originalFilename: 'IMG_8150', contactSheetFilename: 'IMG_8150.JPG', title: 'A Little While', category: people, alt: 'A person sits beside blue water beneath a narrow orange sky', previewSize: [244, 183], description: 'Nothing needed to happen.' },
  { originalFilename: 'fxn 2026-07-07 081943C07F09427DB1', contactSheetFilename: 'fxn 2026-07-07 081943C07F09427DB1.jpg', title: 'White Flowers', category: noticed, alt: 'White flowers and green leaves against a clear blue sky', previewSize: [183, 224] },
]

export type ArchivePhoto = Work & Pick<PhotoEntry, 'originalFilename' | 'emphasis'> & { isPreview: boolean }

export const photography: ArchivePhoto[] = photoEntries.map(({ originalFilename, contactSheetFilename, alt, previewSize, original, ...entry }) => ({
  ...entry,
  id: originalFilename,
  originalFilename,
  isPreview: !original,
  frame: original ?? {
    src: `/media/contact-sheet/${contactSheetFilename}`,
    alt,
    width: previewSize[0],
    height: previewSize[1],
  },
}))

const homePhotoOrder = ['RSCN0391','FB_IMG_1764603643293','DSCN0319','DSCN0339']
export const featuredPhotography = homePhotoOrder.flatMap(id => photography.filter(photo => photo.id === id))

// 📌 Moving Moments: replace the thumbnails and captions, then paste each
// YouTube watch URL, Shorts URL, youtu.be URL, or video ID into its youtube field.
export const moments: Work[] = [
  { id: 'life-somewhere-along-the-way', title: 'Life, Somewhere Along the Way', category: 'Motion', frame: fisherman, description: 'Birds in the sky, a journey through familiar roads, and a fisherman going about his day. Little moments of life, noticed along the way.', youtube: 'https://youtu.be/8E7ByMZoz1k' },
  { id: 'before-the-light-fades', title: 'Before the Light Fades', category: 'Light', frame: seaside, description: "A few quiet moments by the sea, watching the sunlight settle over the water. Nothing in particular, just the beauty of a passing day.", youtube: 'https://youtu.be/iaETwV5vjxw' },
]

export type Project = {
  slug: string
  title: string
  type: string
  status: string
  year?: string
  frame: Frame
  description: string
  youtube: string
  stills: Work[]
  behindTheScenes?: Work[]
  notes: { title: string; body: string }[]
  credits: { label: string; value: string }[]
}

// 📌 Film Projects: update the status, cover, synopsis, and actual year when known.
export const projects: Project[] = [
  {
    slug: 'cairo-never-sleeps',
    title: 'Cairo Never Sleeps',
    type: 'Independent Short Film',
    status: 'In development',
    frame: city,
    description: "I've been thinking about the people who are still on their way home in Cairo, long after they're ready for the day to end. The trains keep coming. The city doesn't seem to notice how tired anyone is.",
    youtube: '', // 📌 Add your film or trailer's YouTube link when it's ready.
    // 📌 Replace the mood references with your production stills when available.
    stills: [
    ],
    // 📌 Describe your own creative choices for the concept, camera, editing, and sound.
    notes: [
      { title: 'Where It Began', body: "I'm still working out what this film might be. I keep coming back to the wait between trains, when everyone has a few minutes to themselves but no one has anywhere to sit." },
      { title: 'What to Look At', body: "I'd like to let the camera stay still while a train comes and goes. Maybe what matters is the platform after the train has left." },
      { title: 'What to Listen For', body: "Footsteps on the platform. The doors closing. I'd like to hear what remains after the train is gone, before cutting to somewhere else." },
    ],
    // 📌 List your actual role, equipment, and editing software.
    credits: [
      { label: 'Personal contribution', value: 'Concept development and visual research' },
      { label: 'Equipment', value: 'To be confirmed during production' },
      { label: 'Editing software', value: 'To be confirmed during post-production' },
    ],
  },
]

export const featuredProject = projects[0]
export const projectPath = (slug: string) => `/film-projects/${slug}`
