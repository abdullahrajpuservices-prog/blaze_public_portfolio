export type MediaKind = 'image' | 'video';

export interface MediaItem {
  id: string;
  title: string;
  kind: MediaKind;
  /** Path to user-supplied asset (e.g. "/assets/aistudio/..."). Leave empty if not yet provided. */
  src: string;
  /** Optional poster image path for video clips. */
  poster?: string;
  /** Descriptive alternative text for images and video labels. */
  alt: string;
  /** Expected file location shown in the plain placeholder when src is missing or fails to load. */
  expectedPath: string;
  /** Tag label identifying the asset group. */
  tag: string;
}

export interface PortfolioCategory {
  id: '3d-modeling' | 'ui-design' | 'scripting' | 'builds';
  title: string;
  description: string;
  tagLabel: string;
  preview: MediaItem;
  items: MediaItem[];
}

export interface ArtCollection {
  id: 'personal-art';
  title: string;
  description: string;
  items: MediaItem[];
}

export const DISCORD_HANDLE = '@its_blaze7';
export const DISCORD_APP_URL = 'discord://';
export const DISCORD_WEB_URL = 'https://discord.com/app';

/**
 * Exactly 4 portfolio categories shown in the 2x2 grid.
 * Uses only the user's attached screenshots and showcase sheets.
 */
export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: '3d-modeling',
    title: '3D Modeling',
    description: 'Assets, character rigs, and meshes tagged with 3D model.',
    tagLabel: '3D model',
    preview: {
      id: '3d-preview',
      title: 'TheListener Showcase',
      kind: 'image',
      src: '/assets/aistudio/listerner_568f60f6.jpeg',
      alt: '3D Modeling Showcase featuring TheListener rigging, texture, in-game rig test, and final render',
      expectedPath: 'public/assets/aistudio/listerner_568f60f6.jpeg',
      tag: '3D model',
    },
    items: [
      {
        id: '3d-1',
        title: 'TheListener Showcase',
        kind: 'image',
        src: '/assets/aistudio/listerner_568f60f6.jpeg',
        alt: '3D Modeling Showcase showing TheListener rigging and armature, texture and anatomy, in-game rigging test, and final model render',
        expectedPath: 'public/assets/aistudio/listerner_568f60f6.jpeg',
        tag: '3D model',
      },
      {
        id: '3d-2',
        title: 'Double-Barrel Shotgun',
        kind: 'image',
        src: '/assets/aistudio/Screenshot_2026-06-14_122813_6838485c.png',
        alt: 'Blender viewport showing a textured double-barrel shotgun 3D model',
        expectedPath: 'public/assets/aistudio/Screenshot_2026-06-14_122813_6838485c.png',
        tag: '3D model',
      },
      {
        id: '3d-3',
        title: 'TheListener Rig & Armature',
        kind: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-31_081329_01620d20.png',
        alt: 'Blender viewport displaying TheListener 3D character mesh with full bone armature and scene hierarchy',
        expectedPath: 'public/assets/aistudio/Screenshot_2026-12-31_081329_01620d20.png',
        tag: '3D model',
      },
      {
        id: '3d-4',
        title: 'Survivor Model Setup',
        kind: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-31_081649_aaa03bac.png',
        alt: 'Blender viewport showing the COL_Survivor hazmat character model aligned to front and side reference sheets',
        expectedPath: 'public/assets/aistudio/Screenshot_2026-12-31_081649_aaa03bac.png',
        tag: '3D model',
      },
      {
        id: '3d-5',
        title: 'Survivor — T-Pose',
        kind: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-29_074005_c0a4ceb2.png',
        alt: 'Survivor hazmat 3D character standing in a T-pose on a Roblox Studio prototype grid',
        expectedPath: 'public/assets/aistudio/Screenshot_2026-12-29_074005_c0a4ceb2.png',
        tag: '3D model',
      },
      {
        id: '3d-6',
        title: 'Survivor — Action Pose',
        kind: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-29_074011_55171892.png',
        alt: 'Survivor hazmat 3D character posed dynamically on a Roblox Studio prototype grid',
        expectedPath: 'public/assets/aistudio/Screenshot_2026-12-29_074011_55171892.png',
        tag: '3D model',
      },
      {
        id: '3d-7',
        title: 'Survivor — Running Pose',
        kind: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-29_084810_4ddf6516.png',
        alt: 'Survivor hazmat 3D character in a mid-run pose testing joint deformations in Roblox Studio',
        expectedPath: 'public/assets/aistudio/Screenshot_2026-12-29_084810_4ddf6516.png',
        tag: '3D model',
      },
      {
        id: '3d-8',
        title: 'TheListener — Low-Poly Grab Poses',
        kind: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-26_144257_bc110ea4.png',
        alt: 'Low-poly version of TheListener 3D character shown across four grab animation poses (Windup, HitClamp, Recover, and idle) in Roblox Studio',
        expectedPath: 'public/assets/aistudio/Screenshot_2026-12-26_144257_bc110ea4.png',
        tag: '3D model',
      },
    ],
  },
  {
    id: 'ui-design',
    title: 'UI Design',
    description: 'Interfaces and layouts tagged with UI Design.',
    tagLabel: 'UI Design',
    preview: {
      id: 'ui-preview',
      title: 'UI Showcase',
      kind: 'image',
      src: '/assets/aistudio/ice_water_71e3c85b.jpeg',
      alt: 'UI Showcase displaying victory results HUD, lobby play button, end screen actions, and responsive reward icons',
      expectedPath: 'public/assets/aistudio/ice_water_71e3c85b.jpeg',
      tag: 'UI Design',
    },
    items: [
      {
        id: 'ui-1',
        title: 'UI Showcase',
        kind: 'image',
        src: '/assets/aistudio/ice_water_71e3c85b.jpeg',
        alt: 'UI Showcase showing victory results HUD, lobby and play button, end screen actions, and responsive reward icons',
        expectedPath: 'public/assets/aistudio/ice_water_71e3c85b.jpeg',
        tag: 'UI Design',
      },
      {
        id: 'ui-2',
        title: 'Classic UI Showcase',
        kind: 'image',
        src: '/assets/aistudio/studui_55c8b58e.jpeg',
        alt: 'Classic UI Showcase featuring classic HUD and leaderboards, multiplier gamepasses, boost and currency UI, and classic iconography',
        expectedPath: 'public/assets/aistudio/studui_55c8b58e.jpeg',
        tag: 'UI Design',
      },
    ],
  },
  {
    id: 'scripting',
    title: 'Scripting',
    description: 'Systems and showcases tagged with Scripting/code.',
    tagLabel: 'Scripting/code',
    preview: {
      id: 'scripting-preview',
      title: 'NPC AI & Pathfinding',
      kind: 'image',
      src: '/assets/aistudio/npc_10c99ca5.jpeg',
      alt: 'Scripting Showcase displaying Apex AI pathfinding, multi-NPC radar zones, reactive state AI, and passive patrol AI',
      expectedPath: 'public/assets/aistudio/npc_10c99ca5.jpeg',
      tag: 'Scripting/code',
    },
    items: [
      {
        id: 'scripting-1',
        title: 'NPC AI & Pathfinding',
        kind: 'image',
        src: '/assets/aistudio/npc_10c99ca5.jpeg',
        alt: 'Scripting Showcase covering Apex AI and pathfinding, multi-NPC radar zones, reactive state AI, and passive patrol AI',
        expectedPath: 'public/assets/aistudio/npc_10c99ca5.jpeg',
        tag: 'Scripting/code',
      },
      {
        id: 'scripting-2',
        title: 'Round System & Movement',
        kind: 'image',
        src: '/assets/aistudio/roundsystem_1b0c84c3.jpeg',
        alt: 'Scripting Showcase covering match arena overview, round timer HUD, bot spawn and rounds, and movement controls',
        expectedPath: 'public/assets/aistudio/roundsystem_1b0c84c3.jpeg',
        tag: 'Scripting/code',
      },
      {
        id: 'scripting-3',
        title: 'Egg & Spawn Pad System',
        kind: 'image',
        src: '/assets/aistudio/stealan_e5212665.jpeg',
        alt: 'Scripting Showcase covering egg pickup and drop, fixed rarity spawns, spawn pad system, and balanced tier pool',
        expectedPath: 'public/assets/aistudio/stealan_e5212665.jpeg',
        tag: 'Scripting/code',
      },
      {
        id: 'scripting-4',
        title: 'Roles, Freeze & Chat Commands',
        kind: 'image',
        src: '/assets/aistudio/ui_f5f4d4cd.jpeg',
        alt: 'Scripting Showcase covering name tag and level system, local freeze effect, chat commands and roles, and rank and level badges',
        expectedPath: 'public/assets/aistudio/ui_f5f4d4cd.jpeg',
        tag: 'Scripting/code',
      },
    ],
  },
  {
    id: 'builds',
    title: 'Builds',
    description: 'Maps and environments designed for gameplay and performance.',
    tagLabel: 'Builds',
    preview: {
      id: 'builds-preview',
      title: 'Realistic Environments',
      kind: 'image',
      src: '/assets/aistudio/realistic-showcase_3ad7ad3c.jpeg',
      alt: 'Project Showcase featuring Stone Arena, City Overpass, Ice Arena, and Desert Valley Roblox maps',
      expectedPath: 'public/assets/aistudio/realistic-showcase_3ad7ad3c.jpeg',
      tag: 'Builds',
    },
    items: [
      {
        id: 'builds-1',
        title: 'Realistic Environments',
        kind: 'image',
        src: '/assets/aistudio/realistic-showcase_3ad7ad3c.jpeg',
        alt: 'Project Showcase featuring Stone Arena, City Overpass, Ice Arena, and Desert Valley maps',
        expectedPath: 'public/assets/aistudio/realistic-showcase_3ad7ad3c.jpeg',
        tag: 'Builds',
      },
      {
        id: 'builds-2',
        title: 'Low-Poly & Cartoony Builds',
        kind: 'image',
        src: '/assets/aistudio/low-poly-cartoony_c511dd82.jpg',
        alt: 'Project Showcase featuring Golf Clubhouse and Pro Shop, Capybara Room interior, Canyon Camping Site, and aerial market view',
        expectedPath: 'public/assets/aistudio/low-poly-cartoony_c511dd82.jpg',
        tag: 'Builds',
      },
      {
        id: 'builds-3',
        title: 'Stud-Style Maps',
        kind: 'image',
        src: '/assets/aistudio/stud-style_6ff93424.jpg',
        alt: 'Project Showcase featuring Portal Tree field and enclosure, terraced canyon and base layout, industrial press detail, and skull fortress',
        expectedPath: 'public/assets/aistudio/stud-style_6ff93424.jpg',
        tag: 'Builds',
      },
    ],
  },
];

/**
 * The 3 personal art pieces made for fun (kept as plain labeled placeholders
 * until those files are attached).
 */
export const PERSONAL_ART_COLLECTION: ArtCollection = {
  id: 'personal-art',
  title: 'Art Pieces',
  description: 'Three personal art pieces made for fun.',
  items: [
    {
      id: 'art-1',
      title: 'Art Piece 01 — Red-Haired Avatar',
      kind: 'image',
      src: '/assets/aistudio/Screenshot_2026-12-12_142629_017652b3.png',
      alt: 'Digital illustration in Krita of a red-haired Roblox avatar wearing a silver crown, glasses, red vest, and dark coat, signed its_blaze7',
      expectedPath: 'public/assets/aistudio/Screenshot_2026-12-12_142629_017652b3.png',
      tag: 'Art',
    },
    {
      id: 'art-2',
      title: 'Art Piece 02 — Violet Chen',
      kind: 'image',
      src: '/assets/aistudio/Screenshot_2026-12-12_142008_9ec86ad8.png',
      alt: 'Digital illustration in Krita of the blue-haired Violet Chen Roblox avatar in a holiday sweater, red scarf, and red sunglasses against a snowy background',
      expectedPath: 'public/assets/aistudio/Screenshot_2026-12-12_142008_9ec86ad8.png',
      tag: 'Art',
    },
    {
      id: 'art-3',
      title: 'Art Piece 03 — Hæri Song',
      kind: 'image',
      src: '/assets/aistudio/Screenshot_2026-12-05_213251_b9752cae.png',
      alt: 'Digital fanart in Krita of the Hæri Song Roblox avatar with light blue hair, cat ears, and glasses, signed Blaze with the Ishin logo',
      expectedPath: 'public/assets/aistudio/Screenshot_2026-12-05_213251_b9752cae.png',
      tag: 'Art',
    },
  ],
};
