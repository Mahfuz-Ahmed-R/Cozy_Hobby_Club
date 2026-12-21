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
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cozy-hobby-club.vercel.app').replace(/\/+$/, '');
