import cairoNightImage from './assets/cairo-night.jpg'
import DSCN0319Image from './assets/DSCN0319.jpg'
import DSCN0339Image from './assets/DSCN0339.jpg'
import DSCN0388Image from './assets/DSCN0388.jpg'
import FB_IMG_1758310351354Image from './assets/FB_IMG_1758310351354.jpg'
import FB_IMG_1764603640256Image from './assets/FB_IMG_1764603640256.jpg'
import FB_IMG_1764603643293Image from './assets/FB_IMG_1764603643293.jpg'
import fishermanImage from './assets/fisherman.jpg'
import fxnImage from './assets/fxn 2026-07-07 081943C07F09427DB1.jpg'
import IMG_7866Image from './assets/IMG_7866.jpg'
import IMG_8150Image from './assets/IMG_8150.jpg'
import PicsArtImage from './assets/PicsArt_08-06-03.23.19.jpg'
import RSCN0391Image from './assets/RSCN0391.jpg'
import DSCN0145Image from './assets/DSCN0145.jpg'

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

type ImportedImage = string | { src: string }

function reference(image: ImportedImage, alt: string, width: number, height: number): Frame {
  return { src: typeof image === 'string' ? image : image.src, alt, width, height }
}

export const hero = reference(DSCN0388Image, 'Clouds above a fading sunset on a rocky coast', 3864, 5152)
export const aboutFrame = reference(FB_IMG_1758310351354Image, 'Personal portrait', 1418, 1408)
const seaside = reference(IMG_7866Image, 'The sun glistening over the water', 3862, 5150)
const city = reference(cairoNightImage, 'Traffic and reflections between tall city buildings at dusk', 612, 408)
const fisherman = reference(fishermanImage, 'A lone fisherman on a rocky ledge overlooking the sea', 1354, 762)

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
  title: string
  category: typeof photoGroups[number]
  frame: Frame
  description?: string
  emphasis?: boolean
}


const photoEntries: PhotoEntry[] = [
  { originalFilename: 'DSCN0319', title: 'At the Edge', category: people, frame: reference(DSCN0319Image, 'A small figure stands on a rocky ledge overlooking the sea', 5152, 3864), emphasis: true, description: "I don't know how long I stood there." },
  { originalFilename: 'RSCN0391', title: 'The Bright Side Of The Moon', category: noticed, frame: reference(RSCN0391Image, 'The lit side of the moon against a black sky', 2272, 1704) },
  { originalFilename: 'FB_IMG_1764603643293', title: 'Broken Crowns', category: noticed, frame: reference(FB_IMG_1764603643293Image, 'Bare branches and their shadows cross an illuminated stone wall', 1440, 1440) },
  { originalFilename: 'DSCN0339', title: 'The Last Red', category: people, frame: reference(DSCN0339Image, 'A standing silhouette and a small red sun above the horizon', 5152, 3864) },
  { originalFilename: 'PicsArt_08-06-03.23.19', title: 'Through the Rock', category: light, frame: reference(PicsArtImage, 'A coastal rock opening frames the sea and a small sun', 3264, 2448), emphasis: true, description: 'There was a little light left.' },
  { originalFilename: 'FB_IMG_1764603640256', title: 'A Boat', category: noticed, frame: reference(FB_IMG_1764603640256Image, 'A small boat on still water under a pastel sky', 1440, 1440) },
  { originalFilename: 'DSCN0388', title: 'For a Moment', category: light, frame: reference(DSCN0388Image, 'Bright sunlight breaks through dark clouds above the sea', 3864, 5152) },
  { originalFilename: 'IMG_7866', title: 'The Wet Sand', category: light, frame: reference(IMG_7866Image, 'Sunset reflected on wet sand beside a diagonal shoreline', 3862, 5150) },
  { originalFilename: 'IMG_8150', title: 'A Little While', category: people, frame: reference(IMG_8150Image, 'A person sits beside blue water beneath a narrow orange sky', 3423, 2567), description: 'Nothing needed to happen.' },
  { originalFilename: 'fxn 2026-07-07 081943C07F09427DB1', title: 'White Flowers', category: noticed, frame: reference(fxnImage, 'White flowers and green leaves against a clear blue sky', 3023, 4032) },
  { originalFilename: 'DSCN0145.JPG', title: 'The Memory of Waves', category: noticed, frame: reference(DSCN0145Image, 'The rocks looked like waves', 5152, 3864) },
]

export type ArchivePhoto = Work & Pick<PhotoEntry, 'originalFilename' | 'emphasis'> & { isPreview: boolean }

export const photography: ArchivePhoto[] = photoEntries.map(({ originalFilename, ...entry }) => ({
  ...entry,
  id: originalFilename,
  originalFilename,
  isPreview: false,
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
