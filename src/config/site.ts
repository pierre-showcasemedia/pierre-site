// Everything about the business that shows up on the site lives here.
// Change a phone number, a service description or a quote once, every page updates.
// Source: Pierre's current site (pierrestephenson.com, which showcasemedia.pro
// forwards to), read Nov 17 2026: copy, services, testimonials and contact details.
import heroTimeMap from "@/data/hero-timemap.json";

export const site = {
  name: "Showcase Media",
  legalName: "Showcase Media LLC",
  shortName: "Showcase Media",
  owner: "Pierre Stephenson",
  tagline: "Make your property stand out.",
  positioning:
    "Award-winning real estate and commercial photography, drone aerials, 3D virtual tours and video across Greater Madison, Dane County, Southern Wisconsin and Northern Illinois.",
  description:
    "Showcase Media is a Madison, Wisconsin real estate and commercial media company: Showcase Photography with a free floor plan (up to 3,000 scanned sq ft), drone aerials, Matterport and Zillow 3D tours, walkthrough video, twilight, virtual staging and business portraits.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.showcasemedia.pro",
  // Client galleries live in the studio app, not on this site.
  portalUrl: process.env.NEXT_PUBLIC_PORTAL_URL ?? "https://portal.showcasemedia.pro",
  // Galleries from before the new studio stay on Pic-Time (Pierre, Nov 17 2026).
  // show: true adds a "Past galleries" link next to Client Login in the footer
  // and the mobile menu. Off until Pierre says yes.
  pastGalleries: { show: false, label: "Past galleries", url: "https://showcasemediallc.pic-time.com/client" },
  market: "Greater Madison, Dane County, Southern Wisconsin and Northern Illinois",
  country: "Wisconsin",
  city: "Madison",
  serviceArea: "Greater Madison, Dane County, Wisconsin and Northern Illinois",
  address: "3315 Ambassador Dr, Madison, WI 53718",
  travel: "No travel fee within 25 miles of our location on the east side of Madison, near Sun Prairie. Farther, travel is $0.50 a mile round trip.",
  email: "mediahero@showcasemedia.pro",
  phoneDisplay: "(608) 345-2123",
  phoneE164: "+16083452123",
  call: "tel:+16083452123",
  text: "sms:+16083452123",
  // Older name kept so shared components still compile: it's his call and text line, not WhatsApp.
  whatsapp: "sms:+16083452123",
  // From Pierre (Nov 17 2026). An empty url hides that link everywhere.
  instagram: { handle: "@showcasemedia.pro", url: "https://www.instagram.com/showcasemedia.pro/" },
  facebook: { handle: "Showcase Media", url: "https://www.facebook.com/profile.php?id=61575736711486" },
  youtube: { handle: "@showcasemediapro", url: "https://www.youtube.com/@showcasemediapro" },
  turnaround: "within 24 hours",
  confirmWithin: "the same day",
  hours: "Shoots Monday to Friday, starting from 9:30 AM to 4 PM. Weekends, earlier or later times by request. We confirm all requested times.",
  bookingLead: "We respond promptly.",
  // How clients pay. Pierre invoices; the gallery unlocks once the invoice is paid.
  payment: {
    agents: "Your gallery lands in your client portal within 24 hours, usually in the morning.",
    direct: "Your downloads open with your paid invoice.",
  },
  // The share image (Open Graph and schema.org): a home at twilight. 1200 x 630.
  shareImage: { src: "/images/site/share.jpg", width: 1200, height: 630 },
  // Pixel sizes of the logo files in public/brand (his high-res transparent PNGs, black and white, Nov 17 2026)
  logo: { width: 2400, height: 801 },
  logoStacked: { width: 2400, height: 801 },
  mark: { width: 880, height: 762 },
};

// The homepage hero: Pierre's video, with a home at twilight as the still that
// shows while it loads and for visitors who ask for reduced motion. Three
// files, made by scripts/add-hero-video.mjs (Nov 23 2026, sharper encode so
// the logo in the middle stays crisp): AV1 for browsers that play it, H.264
// for every other computer, and a lighter 1280-wide file for phones. It plays
// muted and looped behind the buttons, never with sound. Empty = the still only.
// Pierre's film (Dark30 V2). src is a still from it, with the logo drawn,
// shown only when the film can't play. loopFrom: the first scene after the
// logo animation, where each loop carries on (seconds, a keyframe).
export const hero = {
  src: "/images/site/hero-still.jpg",
  width: 1920,
  height: 1080,
  alt: "Homes and the Madison area from the air, filmed by Showcase Media",
  video: { av1: "/clips/hero-1920-av1.mp4", mp4: "/clips/hero-1920.mp4", mobile: "/clips/hero-1280.mp4" },
  loopFrom: 5.372,
};

// Kept from the shared template (components/ScrollHero.tsx). Pierre's homepage uses the still hero above.
export type HeroFilm = {
  mp4: string;
  webm: string;
  mobileMp4: string;
  mobileWebm: string;
  poster: string;
  cover: string;
  alt: string;
  stages: string[];
  timeMap: number[];
};

export const heroFilm: HeroFilm = {
  mp4: "",
  webm: "",
  mobileMp4: "",
  mobileWebm: "",
  poster: hero.src,
  cover: hero.src,
  alt: hero.alt,
  stages: [],
  timeMap: heroTimeMap,
};

export const nav = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

// Brokerages named in his testimonials (his current site).
export const trustedBy: string[] = ["Stark Company Realtors", "Accord Realty", "eXp Realty", "Lauer Realty Group"];

// Brokerage and client logos for "Trusted by" (Pierre's Google Drive folder,
// Dec 18 2026), trimmed and sized by us. The home page shows these in place
// of the names above. Files are in public/images/brokerages/; w and h are
// the file's pixel size.
export const brokerageLogos: { name: string; src: string; w: number; h: number }[] = [
  { name: "Accord Realty", src: "/images/brokerages/accordrealty.png", w: 437, h: 128 },
  { name: "Alvarado Real Estate Group", src: "/images/brokerages/alvaradoregroup.png", w: 357, h: 141 },
  { name: "A Way Home", src: "/images/brokerages/awayhomelogo-horiz.png", w: 470, h: 160 },
  { name: "Badger Realty", src: "/images/brokerages/badgerrealty.png", w: 182, h: 77 },
  { name: "Browning Real Estate Group", src: "/images/brokerages/browningregroup.png", w: 272, h: 160 },
  { name: "Buell Real Estate Group", src: "/images/brokerages/buellregroup.png", w: 172, h: 121 },
  { name: "Bunbury & Associates", src: "/images/brokerages/bunburyassociates.png", w: 270, h: 155 },
  { name: "Castle Realty", src: "/images/brokerages/castlerealty.png", w: 125, h: 160 },
  { name: "Century 21", src: "/images/brokerages/century21.png", w: 329, h: 153 },
  { name: "Christie's International Real Estate", src: "/images/brokerages/christiesinternationalre.png", w: 200, h: 124 },
  { name: "Collective Real Estate Group", src: "/images/brokerages/collectiveregroup.png", w: 327, h: 160 },
  { name: "Compass", src: "/images/brokerages/compassrealty.png", w: 725, h: 160 },
  { name: "Erchull Real Estate Group", src: "/images/brokerages/erchullregroup.png", w: 274, h: 160 },
  { name: "eXp Realty", src: "/images/brokerages/exprealty.png", w: 308, h: 160 },
  { name: "Fair Deal Home Buyers", src: "/images/brokerages/fairdealhomebuyers.png", w: 436, h: 117 },
  { name: "First Weber", src: "/images/brokerages/firstweber.png", w: 312, h: 160 },
  { name: "Home Team 4U", src: "/images/brokerages/hometeam4u.png", w: 141, h: 147 },
  { name: "Husky Homes", src: "/images/brokerages/huskyhomes.png", w: 317, h: 160 },
  { name: "Investors Associated", src: "/images/brokerages/investorsassociated.png", w: 358, h: 160 },
  { name: "Keller Williams", src: "/images/brokerages/kellerywilliams.png", w: 331, h: 151 },
  { name: "Lauer Realty Group", src: "/images/brokerages/lauerregroup.png", w: 154, h: 160 },
  { name: "LeGrand", src: "/images/brokerages/legrand.png", w: 417, h: 96 },
  { name: "Mad City Dream Homes", src: "/images/brokerages/madcitydreamhomes.png", w: 126, h: 160 },
  { name: "Midwest Solar", src: "/images/brokerages/midwestsolar.png", w: 197, h: 139 },
  { name: "Minter Team", src: "/images/brokerages/minterteam.png", w: 202, h: 71 },
  { name: "Real Broker", src: "/images/brokerages/real.png", w: 307, h: 140 },
  { name: "Realty Executives", src: "/images/brokerages/realtyexecutives.png", w: 214, h: 101 },
  { name: "RE/MAX Preferred", src: "/images/brokerages/remaxpreferred.png", w: 326, h: 97 },
  { name: "Restaino & Associates", src: "/images/brokerages/restainoassociates.png", w: 339, h: 160 },
  { name: "Rockwood Realty", src: "/images/brokerages/rockwoodrealty.png", w: 214, h: 92 },
  { name: "Sara Investment Real Estate", src: "/images/brokerages/sarainvestmentre.png", w: 205, h: 48 },
  { name: "Shorewest Realtors", src: "/images/brokerages/shorewestrealtors.png", w: 180, h: 78 },
  { name: "Sprinkman Real Estate", src: "/images/brokerages/sprinkmanre.png", w: 121, h: 160 },
  { name: "Stark Company Realtors", src: "/images/brokerages/stark.png", w: 338, h: 160 },
  { name: "SVA Certified Public Accountants", src: "/images/brokerages/svacertifiedpublicaccountants.png", w: 102, h: 160 },
  { name: "TASC", src: "/images/brokerages/tasc.png", w: 188, h: 72 },
  { name: "The 608", src: "/images/brokerages/the608.png", w: 171, h: 44 },
  { name: "The Hub Realty", src: "/images/brokerages/thehubrealty.png", w: 357, h: 131 },
  { name: "Veridian Homes", src: "/images/brokerages/veridianhomes.png", w: 250, h: 160 },
  { name: "Wisconsin School of Business", src: "/images/brokerages/wisschoolofbusiness.png", w: 336, h: 136 },
];

// Business portraits (Pierre's Google Drive folder, Dec 22 2026), shown on
// the Business Portraits page. Files in public/images/portraits/, numbered
// (no names in the file names); w and h are the file's pixel size.
export const portraitGallery: { src: string; w: number; h: number; caption?: string }[] = [
  { src: "/images/portraits/portrait-01.jpg", w: 2000, h: 1456 },
  { src: "/images/portraits/portrait-02.jpg", w: 1333, h: 2000 },
  { src: "/images/portraits/portrait-03.jpg", w: 2000, h: 1333 },
  { src: "/images/portraits/portrait-04.jpg", w: 2000, h: 1333 },
  { src: "/images/portraits/portrait-05.jpg", w: 1301, h: 2000 },
  { src: "/images/portraits/portrait-06.jpg", w: 1520, h: 2000 },
  { src: "/images/portraits/portrait-07.jpg", w: 1333, h: 2000 },
  { src: "/images/portraits/portrait-08.jpg", w: 1374, h: 2000 },
  { src: "/images/portraits/portrait-09.jpg", w: 1520, h: 2000 },
  { src: "/images/portraits/portrait-10.jpg", w: 1520, h: 2000 },
  { src: "/images/portraits/portrait-11.jpg", w: 1333, h: 2000 },
  { src: "/images/portraits/portrait-12.jpg", w: 1333, h: 2000 },
  { src: "/images/portraits/portrait-13.jpg", w: 2000, h: 1333 },
  { src: "/images/portraits/portrait-14.jpg", w: 2000, h: 1333 },
  { src: "/images/portraits/portrait-16.jpg", w: 2000, h: 1333 },
  { src: "/images/portraits/portrait-17.jpg", w: 2000, h: 2000 },
];

// Virtual staging, before and after (Pierre's Google Drive folder, Dec 21
// 2026), shown with a slider on the Virtual Staging page. Each pair is the
// same size. Files in public/images/staging/.
export const stagingPairs: { before: string; after: string; w: number; h: number; room: string; beforeLabel?: string; afterLabel?: string }[] = [
  { before: "/images/staging/living-room-1-before.jpg", after: "/images/staging/living-room-1-after.jpg", w: 2000, h: 1328, room: "Living room" },
  { before: "/images/staging/dining-1-before.jpg", after: "/images/staging/dining-1-after.jpg", w: 2000, h: 1333, room: "Dining room" },
  { before: "/images/staging/bedroom-1-before.jpg", after: "/images/staging/bedroom-1-after.jpg", w: 2000, h: 1332, room: "Bedroom" },
  { before: "/images/staging/deck-1-before.jpg", after: "/images/staging/deck-1-after.jpg", w: 2000, h: 1125, room: "Deck" },
  { before: "/images/staging/family-room-1-before.jpg", after: "/images/staging/family-room-1-after.jpg", w: 2000, h: 1333, room: "Family room" },
  { before: "/images/staging/bedroom-2-before.jpg", after: "/images/staging/bedroom-2-after.jpg", w: 2000, h: 1331, room: "Bedroom" },
  { before: "/images/staging/dining-2-before.jpg", after: "/images/staging/dining-2-after.jpg", w: 2000, h: 1332, room: "Dining room" },
  { before: "/images/staging/winter-1-before.jpg", after: "/images/staging/winter-1-after.jpg", w: 2000, h: 1236, room: "Exterior, summer to virtual winter", beforeLabel: "Summer (original)", afterLabel: "Virtual winter" },
];

// Floor plan examples (Pierre's Google Drive folder, Dec 21 2026), shown on
// the Floor Plans page. Files in public/images/floor-plans/.
export const floorPlanGallery: { src: string; w: number; h: number; caption?: string }[] = [
  { src: "/images/floor-plans/standard-1.jpg", w: 2400, h: 1800, caption: "Standard floor plan" },
  { src: "/images/floor-plans/standard-2.jpg", w: 2400, h: 1800, caption: "Standard floor plan" },
  { src: "/images/floor-plans/upgraded.jpg", w: 2400, h: 1800, caption: "Upgraded floor plan" },
  { src: "/images/floor-plans/cad.jpg", w: 1024, h: 701, caption: "CAD floor plan" },
];

// Word for word from the Testimonials section of his current site.
export const testimonials: { quote: string; name: string; brokerage: string; photo?: string }[] = [
  {
    quote:
      "I've been working with Pierre for years as my favorite photographer for all of my listings. He has a very professional, warm and relaxed demeanor while maintaining a very high level of work and attention to detail. His photos are beautiful and represent my listings in their best possible light.",
    name: "Wendy Jones Hill, Realtor, Broker",
    brokerage: "Stark Company Realtors",
  },
  {
    quote:
      "Pierre is one of the best photographers I have worked with in my real estate business. His attention to detail is outstanding. What I love most is that he doesn't just come to shoot the photos, he offers suggestions to ensure the end product will be the best.",
    name: "Tiffany Tobias, Realtor, Broker",
    brokerage: "Stark Company Realtors",
  },
  {
    quote:
      "I've had the pleasure of working with Pierre for our real estate photography and couldn't be more impressed. He captured the essence of our properties with stunning clarity and attention to detail.",
    name: "Brandon Grosse, Broker",
    brokerage: "Accord Realty",
  },
  {
    quote:
      "Pierre is the best photographer I have used in the 10 years I have been a Realtor. His photos always present my listings in the best possible way. Photos are ready within 24 hrs. He is professional and a great guy.",
    name: "Rich Wirth, Realtor",
    brokerage: "Stark Company Realtors",
  },
  {
    quote:
      "Pierre was an absolute pleasure to work with. His professionalism and punctuality made the entire process smooth and stress-free. Pierre has an exceptional eye for angles and composition, which truly brings out the best in every space he photographs.",
    name: "Anna Ysquierdo, Realtor",
    brokerage: "eXp Realty",
  },
  {
    quote:
      "His keen eye for detail and expertise in showcasing the best features of the property truly make a difference. The images are not only stunning but also effectively convey the essence of the space.",
    name: "Alejandra Torres, Realtor",
    brokerage: "Lauer Realty Group",
  },
];

// A short muted loop for a service card: plays while the card is on screen, never with sound.
export type ServiceClip = { mp4: string; webm?: string };

export type Service = {
  slug: string;
  name: string;
  short: string;
  body: string;
  image: string; // the poster: shown first, and the still when motion is off
  clip: ServiceClip | null;
  href?: string; // where the home page card goes: the service's own page, /services/[slug]
  examples?: string; // where "See examples" goes on /services; no link when there are no examples yet
  included?: boolean; // comes with every shoot
  quoted?: boolean; // not in the price list yet: the page reads "Quoted" and links to Contact
};

export const services: Service[] = [
  {
    slug: "photography",
    name: "Showcase Photography",
    short: "Photography",
    body: "Up to 40 images with Showcase editing: HDR detail, blue sky replacement as needed, window views, fire in the fireplaces and green grass. A free floor plan comes with every shoot (up to 3,000 sq ft of total scanned space) and one virtual twilight exterior to grab attention.",
    image: "/images/site/service-photography.jpg",
    clip: null,
    href: "/services/photography", examples: "/portfolio",
  },
  {
    slug: "aerial",
    name: "Drone Aerials",
    short: "Drone",
    body: "Drone photos and cinematic aerial video that highlight the property and surrounding area from a unique perspective. FAA certified drone pilot.",
    image: "/images/site/service-aerial.jpg",
    clip: null,
    href: "/services/aerial", examples: "/portfolio",
  },
  {
    slug: "tours",
    name: "3D Virtual Tours",
    short: "3D Tours",
    body: "Immersive self-guided Matterport or Zillow 3D virtual tours let remote clients explore at their own pace. Hosted for up to a year, with a free basic floor plan (up to 3,000 sq ft total scanned).",
    image: "/images/site/service-3d-tours.jpg",
    clip: null,
    href: "/services/tours",
  },
  {
    slug: "video",
    name: "Walkthrough Videography",
    short: "Walkthrough Video",
    body: "Walkthrough and Agent Tour films set to music with advanced imaging options that elevate your property. Aerial intro and closing clips come with every film.",
    image: "/images/site/service-walkthrough.jpg",
    clip: { mp4: "/media/walkthrough-loop.mp4" }, // a silent 6 second exterior drone shot from his Equestrian Getaway film (Pierre, Dec 30 2026)
    href: "/services/video", examples: "/portfolio/video",
  },
  {
    slug: "floor-plans",
    name: "Floor Plans",
    short: "Floor Plans",
    body: "A free basic floor plan* with dimensions comes with every Showcase Photography shoot and every 3D Virtual Tour (up to 3,000 sq ft of total scanned space). Larger square footage, Upgraded, and CAD floor plans are available upon request.",
    image: "/images/site/service-floor-plans.jpg",
    clip: null,
    href: "/services/floor-plans",
  },
  {
    slug: "staging",
    name: "Virtual Staging",
    short: "Staging",
    body: "Virtually stage an empty or cluttered room and bring the space to life. Declutter furnished rooms, and change exterior seasons without a reshoot. ",
    image: "/images/site/service-staging.jpg",
    clip: null,
    href: "/services/staging",
  },
  {
    slug: "twilight",
    name: "Virtual Twilight",
    short: "Twilight",
    body: "Create virtual twilight from your daytime exteriors, or take real twilight photography near dusk.",
    image: "/images/site/service-twilight.jpg",
    clip: null,
    href: "/services/twilight", examples: "/portfolio",
  },
  {
    slug: "portraits",
    name: "Business Portraits",
    short: "Portraits",
    body: "Environmental business portraits or group portraits, photographed on location.",
    image: "/images/site/service-portraits.jpg",
    clip: null,
    href: "/services/portraits",
  },
];

// The quiet line under the services list.
export const serviceExtras = {
  editing: "Every image gets Showcase editing. Photos are ready within 24 hours, 48 hours guaranteed; videos in 48 to 72 hours.",
  video: "*A free basic floor plan comes with every Showcase Photography shoot and every 3D tour, up to 3,000 sq ft of total scanned space (garages, basements and unfinished areas count). Larger floor plans are $30 to $75.",
};

export const howItWorks = [
  {
    step: "01",
    title: "Book",
    body: "Book online in about two minutes, call or text us.",
  },
  {
    step: "02",
    title: "Confirm",
    body: "No waiting days. We confirm your date and time promptly.",
  },
  {
    step: "03",
    title: "Shoot",
    body: "Photos, drone, video, 3D tour, and a floor plan in one visit, anywhere in southern Wisconsin.",
  },
  {
    step: "04",
    title: "Gallery",
    body: "Your gallery is delivered to your client portal within 24 hours, typically in the morning.",
  },
];

// Walkthrough films on Pierre's YouTube channel, in his order (Dec 30 2026).
// Shown on the Walkthrough Videography page: the wide films first, then the
// vertical ones; the player loads only when someone presses play. Add one:
// its YouTube id, a short title, and wide: true if it isn't vertical.
export const walkthroughFilms: { id: string; title: string; wide?: boolean }[] = [
  { id: "AZmsY57nljY", wide: true, title: "Equestrian Getaway" },
  { id: "IGN0PV8rkXg", title: "Prairie du Sac, agent tour" },
  { id: "Gyw02JzyDRM", title: "Sun Prairie, signature walkthrough" },
  { id: "ON3gvFr_-Ws", title: "Burlington, agent walkthrough" },
  { id: "WRWwYp6ng_I", title: "DeForest walkthrough" },
  { id: "NgoKQ1VYGwE", wide: true, title: "Spring Green walkthrough" },
  { id: "0_cjtEO3YZE", title: "Stoughton, agent walkthrough" },
  { id: "TihTiPBJVV4", title: "Madison walkthrough" },
  { id: "GrqAV5Vvqdc", title: "Madison walkthrough" },
  { id: "8UJnaB2sELU", wide: true, title: "Poynette walkthrough" },
];

// Films on YouTube (or Vimeo: "vimeo:<id>").
export const films: { title: string; video: string; cover: string; location: string }[] = [];

// 3D tours from Pierre's embed codes (Nov 25 2026). Paste only the address
// inside src="..." of the embed code: Matterport (my.matterport.com/show/?m=)
// or Zillow (www.zillow.com/view-imx/). Shown on Portfolio and /services/tours.
export type Tour = { title: string; kind: "matterport" | "zillow"; src: string };
export const tours: Tour[] = [
  { title: "Matterport 3D tour", kind: "matterport", src: "https://my.matterport.com/show/?m=jGmuVQBTaaB" },
  { title: "Zillow 3D tour", kind: "zillow", src: "https://www.zillow.com/view-imx/8ba0b55a-275a-4188-b1b8-05836bf048da?setAttribution=mls&wl=true&initialViewType=pano&utm_source=dashboard" },
];

// The FAQ page (/faq): Pierre's own questions and answers, from his
// "Real Estate Shoot FAQs" PDF (Dec 31 2026), lightly tidied. Edit freely: each
// entry is { q: "question", a: "answer" }, and an optional link under it.
export function faqs(): { q: string; a: string; href?: string; link?: string }[] {
  return [
    { q: "How do I book a shoot?", a: "Book a shoot online, see your estimate as you go, and submit your scheduling request in under two minutes. Online bookings go straight into our system, and you're always welcome to call or text us with the details and any questions.", href: "/book", link: "Book a shoot" },
    { q: "When will I receive my photos, floor plan, 3D tour or walkthrough video?", a: "Your gallery of photos, drone photos and floor plans arrives in your client area within 24 hours, typically in the morning before we head out for the next day of shoots. The link to your Matterport or Zillow 3D tour is delivered at the same time, within 24 hours. Walkthrough videos, agent tour videos and cinematic aerial videos are edited to music with special effects and optional advanced imaging effects, and typically take 48 to 72 hours." },
    { q: "How far in advance should I schedule?", a: "It depends on how flexible the shoot schedule can be, how much time is needed onsite for the services you choose, and how busy the time of year is. Real estate shoots typically book about a week in advance. If your property needs a specific date and time, you may need to schedule a week ahead. If you can be flexible on the time of day, we can often book 1 to 3 days in advance." },
    { q: "How long does a real estate photography shoot take?", a: "Photography for an average sized home typically takes about an hour. Extra time is needed for additional services or larger properties. Please ask in advance and let your client or anyone else involved know the timeframe." },
    { q: "How should the home be prepared?", a: "Decluttering is the first step. Simplify the spaces as much as possible: clear the counters, put away personal items that distract or that you don't want shown publicly, turn on all the lights, open the blinds and drapes, hide outdoor trash bins, move cars from the driveway, and don't park directly in front of the house." },
    { q: "Does the agent or homeowner need to be there?", a: "Not necessarily. We can use a lockbox, Supra or other arranged access, as long as the home is photo ready." },
    { q: "Can you photograph an occupied home or one with pets?", a: "Things go faster and smoother when a home is unoccupied, but we work with homeowners and their pets all the time and will do our best to make the process as easy as possible." },
    { q: "What happens if the weather is bad?", a: "We can still shoot through some minor bad weather. Exteriors can be photographed in light rain, with gray skies replaced by blue skies in editing, and interiors can be photographed as planned. Drone aerials need no rain. We schedule with the forecast in mind, and may return for exteriors and drone aerials if the weather is bad." },
    { q: "Do you photograph rentals, commercial spaces or new construction?", a: "Yes. We work with owners, agents, builders, property managers and short term rental hosts." },
    { q: "Do you charge for travel?", a: "Travel is free within 25 miles of our location on the east side of Madison, near Sun Prairie. Farther travel is $0.50 per mile round trip." },
    { q: "What areas do you serve?", a: "We primarily serve Greater Madison, Dane County and southern Wisconsin communities. Travel outside these areas can be arranged by request." },
    { q: "Are you insured?", a: "Yes. We're fully insured and happy to provide our certificate of coverage on request." },
    { q: "What is your cancellation and rescheduling policy?", a: "You can cancel or reschedule for free up to 24 hours before your appointment. Later changes incur a 50% fee, plus any travel fees if we're already on the way." },
    { q: "Are your drone pilots licensed?", a: "Yes. Our pilots are FAA Part 107 certified. All flights depend on the weather and comply with airspace restrictions." },
    { q: "How can I use the photos?", a: "Your license covers marketing the property on the MLS, social media, your website and in print. Contact us about use by third parties, such as builders or stagers." },
    { q: "Can you remove objects, declutter or defurnish a room in editing?", a: "Yes. Simple small object removal is included in our normal editing and can be requested. Removing clutter or defurnishing a room is treated as virtual staging and charged the same." },
    { q: "When is payment due, and how do I pay?", a: "Payment is due when your photos are ready, and it unlocks the download. You can pay directly through our online invoice by credit card, debit card or ACH." },
    { q: "Do virtual staging, virtual twilight or AI enhancements need to be disclosed?", a: "Wisconsin's 2025 Act 69, which takes effect January 1, 2027, requires disclosure of digitally or AI altered photo or video advertising that creates a false or misleading impression. We watermark every virtually staged, virtual twilight, defurnished, virtual season or other effect image that doesn't show the property exactly as it is. Any video with virtual or AI effects ends with a disclosure statement, in line with the law and MLS rules." },
    { q: "Do you create horizontal or vertical tour videos?", a: "Both. Horizontal gives a wider, more cinematic view and suits viewers on a computer. Vertical suits social media and viewers who mostly watch on their phones." },
    { q: "How long does my gallery stay online?", a: "Your gallery stays active for one year, so you can come back and download photos and floor plans at any time." },
  ];
}

// The credentials list on the About page (from his About page).
export const gear = [
  { label: "Credentials", value: "PPA Master Photographer (M.Photog.) and Craftsman (Cr.)" },
  { label: "Drone", value: "FAA certified drone pilot" },
  { label: "Experience", value: "Over 30 years in commercial, real estate and portrait photography" },
  { label: "Teaching", value: "Madison College, and seminars and workshops across North America" },
  { label: "3D tours", value: "Matterport and Zillow" },
];
