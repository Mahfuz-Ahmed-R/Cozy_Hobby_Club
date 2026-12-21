export const SITE_CONFIG = {
  "brand": "Cozy Hobby Club",
  "slugName": "cozy-hobby-club",
  "tagline": "Screen-free hobby night ideas, journaling party prompts, and free printable trackers.",
  "heroTitle": "Cozy Hobby Club: Slow, Analog Nights at Home",
  "heroSubtitle": "Printable journal templates, beginner craft night supply lists, and cozy hosting checklists.",
  "niche": "Analog Hobbies & Journaling",
  "pinterest": "@cozyhobbyclub",
  "postRoute": "posts",
  "privacyRoute": "privacy-policy",
  "extraLegal": null,
  "aboutSummary": "Cozy Hobby Club curates practical, screen-free hobby guides, journaling prompts, and free printable templates for solo evenings and friend nights.",
  "honestyNote": "Guides and templates are original editorial resources. Any supply price ranges mentioned are rough examples.",
  "lively": {
      "eyebrow": "Slow nights in",
      "headline": "Phone down,",
      "accent": "hobby up.",
      "cover": "Cover 01 / 02",
      "promise": "Journaling parties, puzzle nights, and beginner craft lists — screen-free evenings that actually happen.",
      "gallery": [
          {
              "src": "/images/lively/lively-1.webp",
              "alt": "Friends journaling around a warm table with tea and prompt cards",
              "caption": "Journaling party: 12 prompts, warm drinks, zero pressure to share."
          },
          {
              "src": "/images/lively/lively-2.webp",
              "alt": "A cozy puzzle night table with snacks, lamps and a half-finished puzzle",
              "caption": "Puzzle night pacing: good light, clean-finger snacks, one shared win."
          }
      ],
      "methodTitle": "The cozy method",
      "methodIntro": "Analog hobbies stick when the setup is tiny, the supplies are listed, and nobody has to be good at it.",
      "steps": [
          {
              "title": "Pick a night",
              "text": "One theme, one playlist, phones in another room for the first hour."
          },
          {
              "title": "Use the list",
              "text": "Exact supply lists and printable prompt cards mean no mid-evening shopping run."
          },
          {
              "title": "Finish small",
              "text": "Under-45-minute projects, a photo of the table, and the next date before people leave."
          }
      ]
  },
  "categories": [
    {
      "name": "Hobby Night Hosting Ideas",
      "slug": "hobby-night-hosting-ideas"
    },
    {
      "name": "Journaling Party Prompts",
      "slug": "journaling-party-prompts"
    },
    {
      "name": "Free Journal Templates & Trackers",
      "slug": "free-journal-templates-trackers"
    },
    {
      "name": "Cozy Analog Hobbies",
      "slug": "cozy-analog-hobbies"
    },
    {
      "name": "Craft Night for Beginners",
      "slug": "craft-night-for-beginners"
    }
  ]
} as const;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cozy-hobby-club.pages.dev').replace(/\/+$/, '');
