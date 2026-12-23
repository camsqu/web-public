export const site = {
  name: 'Cameron Squire',
  title: 'Cameron Squire, solutions engineer',
  tagline: 'Solutions engineer at Cloudflare. Yes, another nerd with too many domains.',
  email: 'hello@cameronsquire.com',
  linkedin: 'https://www.linkedin.com/in/camsqu/',
  github: 'https://github.com/camsqu',
};

export interface Win {
  id: string;
  /** Title bar text. */
  tab: string;
  years?: string;
  heading: string;
  body: string[];
  photo?: boolean;
}

/** Back to front. The last window is open when the page loads. */
export const windows: Win[] = [
  {
    id: 'sjsu',
    tab: 'San Jose State',
    years: '2021 to 2024',
    heading: 'B.S. Engineering Technology',
    body: [
      'Computer Network System Management, with courses in network security, cybersecurity management and connected products.',
      'Before that, computer network engineering at Santa Barbara City College.',
    ],
  },
  {
    id: 'verkada',
    tab: 'Verkada',
    years: '2023 to 2025',
    heading: 'Technical Support Engineer',
    body: [
      'I troubleshot hardware and software with customers, ran root cause analysis on recurring issues and worked with product and engineering on permanent fixes.',
      'San Mateo. Intern in spring 2023, then full time from June 2024 to July 2025.',
    ],
  },
  {
    id: 'cloudflare',
    tab: 'Cloudflare',
    years: '2025 to present',
    heading: 'Solutions Engineer',
    body: [
      'I work with customers before they buy. I lead the technical conversations and validate solutions that help protect the internet.',
      'San Francisco, since July 2025.',
    ],
  },
  {
    id: 'about',
    tab: 'About me',
    heading: "Hi, I'm Cameron",
    photo: true,
    body: [
      'I have been playing with computers since 2002 and working on them since 2012. I started with HTML in high school, then taught myself Windows Server in virtual machines, for fun.',
      'Most of my spare time goes into my homelab and cars. I also like public transit and security flaws, both physical and virtual.',
    ],
  },
];

// Names only: leave hostnames and version numbers off the public site.
export const homelab = [
  {
    name: 'Homelab',
    children: [
      { name: 'Angela' },
      { name: 'Cisco Call Manager' },
      { name: 'Cisco Unity' },
      { name: 'Home Assistant' },
      { name: 'Satisfactory' },
      {
        name: 'Windows',
        children: ['2000', 'ME', 'XP', 'Vista', '7', '8.1', '10'].map((v) => ({ name: `Windows ${v}` })),
      },
    ],
  },
];
