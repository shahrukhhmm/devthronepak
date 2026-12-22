export const chidiyaUddProduct = {
  id: 'chidiya-udd',
  name: 'Chidiya Udd',
  tagline: 'Fast, colorful, offline-first desi "fly or not" reaction game for kids & families.',
  shortDescription: 'Fast desi "fly or not" reaction game. Tap Fly if it can fly, Pass if it cannot!',
  version: '1.0.1+2',
  platform: 'Android',
  category: 'Game · Casual / Family / Kids',
  price: 'Free',
  status: 'Preparing for Google Play',
  image: '/images/products/chidiya-udd-logo.png',
  privacyPolicyUrl: '/privacy-policy/chidiya-udd',
  screenshots: [
    {
      src: '/game-screenshots/sc1 home.jpeg',
      title: 'Home Screen',
      caption: 'Single Player, Two Players, Character Gallery, High Score & EN/اردو switcher.'
    },
    {
      src: '/game-screenshots/sc2 (2).jpeg',
      title: 'Select Difficulty',
      caption: 'Choose Easy (5 Lives), Medium (4 Lives), Hard (3 Lives), or Practice Mode.'
    },
    {
      src: '/game-screenshots/sc.jpeg',
      title: 'Live Gameplay',
      caption: 'Tap Fly or Pass with Kid Mode fun facts shown during rounds.'
    },
    {
      src: '/game-screenshots/sc3.jpeg',
      title: 'Character Collection',
      caption: 'Browse and unlock 60 birds, insects, animals, sea creatures, and objects.'
    },
    {
      src: '/game-screenshots/sc2.jpeg',
      title: 'High Scores & Stats',
      caption: 'Track Solo, Player 1, and Player 2 best scores, stars, and games played.'
    },
    {
      src: '/game-screenshots/sc5.jpeg',
      title: 'Settings & Themes',
      caption: 'English, Roman Urdu & Urdu, Sound, Haptics, Kid Mode, and 6 backgrounds.'
    }
  ],
  fullDescription: [
    'Chidiya Udd brings the beloved classic desi childhood game to Android with vibrant visuals, playful audio feedback, and zero distractions. An item appears on screen—tap Fly if it can naturally fly, or tap Pass if it cannot!',
    'Built with Flutter for smooth 60fps performance, the game works 100% offline with no account required, no internet permission, no active ads, and no personal data collection. It is ideal for kids, solo practice, and family game nights.'
  ],
  quickStats: [
    { label: 'Game Items', value: '60+' },
    { label: 'Levels', value: '30' },
    { label: 'Languages', value: '3' },
    { label: 'Offline Ready', value: '100%' }
  ],
  badges: ['Offline-First', 'No Ads', 'Kid-Friendly', 'No Sign-In Required', 'Free to Play'],
  highlights: [
    {
      title: 'Solo & 2-Player Local Mode',
      desc: 'Play Solo Challenge across multiple difficulties or compete head-to-head with friends and family in local pass-and-play mode on one device.'
    },
    {
      title: 'English, Roman Urdu & Urdu',
      desc: 'Full trilingual interface and item labels featuring crisp Noto Nastaliq Urdu typography so everyone in the family can play comfortably.'
    },
    {
      title: '30 Progressive Levels',
      desc: 'Advance through Baby Flyer (Levels 1–5), Little Flyer (6–10), Bird Explorer (11–20), and Sky Champion (21–30) with escalating targets and star rewards.'
    },
    {
      title: 'Unlockable Characters & Daily Challenges',
      desc: 'Collect stars by playing to unlock birds, insects, animals, sea creatures, reptiles, and everyday objects—plus daily challenges and achievements.'
    },
    {
      title: 'Kid Mode with Fun Facts',
      desc: 'Optional Kid Mode shows educational fun facts during gameplay to help young players learn about animals, birds, and nature while playing.'
    },
    {
      title: '6 Scenic Backgrounds & Feedback',
      desc: 'Customize gameplay with Meadow, Sky, Garden, Sunset, Mountains, or Beach themes, paired with toggleable sound effects and haptic feedback.'
    }
  ],
  howToPlay: [
    {
      step: '01',
      title: 'Watch the Item',
      desc: 'A colorful bird, insect, animal, sea creature, or everyday object appears on the screen.'
    },
    {
      step: '02',
      title: 'Tap "Fly" if It Can Fly',
      desc: 'If the item can naturally fly (like a sparrow, parrot, butterfly, or bee), tap the Fly button quickly.'
    },
    {
      step: '03',
      title: 'Tap "Pass" if It Cannot Fly',
      desc: 'If the item cannot fly (like a cat, car, turtle, chair, or dolphin), tap the Pass button.'
    },
    {
      step: '04',
      title: 'Build Streaks & Earn Stars',
      desc: 'Every 5 consecutive correct answers triggers a streak bonus point. Earn stars to unlock new characters and complete levels.'
    },
    {
      step: '05',
      title: 'Use Extra Time & Kid Mode',
      desc: 'Activate your one-time Extra Time power-up during tricky rounds, and keep Kid Mode enabled for educational fun facts.'
    }
  ],
  difficultyModes: [
    { mode: 'Easy', lives: '5', timer: 'Untimed', notes: 'Relaxed pace ideal for young kids and beginners.' },
    { mode: 'Medium', lives: '4', timer: '2.5s → 1.0s', notes: 'Balanced speed that gets faster every 4 rounds.' },
    { mode: 'Hard', lives: '3', timer: '2.0s → 0.65s', notes: 'Fast reflex challenge for experienced players.' },
    { mode: 'Practice', lives: 'Unlimited', timer: '4.0s → 2.5s', notes: 'Learn the 60+ items with no game-over penalty.' }
  ],
  playStoreDeclarations: [
    {
      title: 'Privacy Policy',
      status: 'Published',
      detail: 'Dedicated public privacy policy hosted on devthrone.com covering local storage, offline operation, children’s privacy, and contact info.',
      link: '/privacy-policy/chidiya-udd',
      linkLabel: 'View Policy'
    },
    {
      title: 'Sign-In Details',
      status: 'Not Required',
      detail: 'All gameplay, levels, settings, and features are accessible immediately without creating an account, logging in, or verifying identity.'
    },
    {
      title: 'Ads',
      status: 'No Ads',
      detail: 'Ads are completely disabled in version 1.0.1+2. No banner, interstitial, rewarded, or app-open ads or active ad SDKs are included.'
    },
    {
      title: 'Content Rating',
      status: 'Everyone / All Ages',
      detail: 'No violence, no crude humor, no gambling, no user-generated content, no chat, no external links in gameplay, and no in-app purchases.'
    },
    {
      title: 'Target Audience',
      status: 'Kids & Families',
      detail: 'Designed to be family-friendly and suitable for children and adults alike, featuring an educational Kid Mode with fun facts.'
    },
    {
      title: 'Data Safety',
      status: 'No Data Collected',
      detail: 'Zero personal data collected, transmitted, or shared with third parties. The Android app does not request INTERNET permission. Only local scores and settings are saved on-device via SharedPreferences.'
    },
    {
      title: 'Government Apps',
      status: 'No',
      detail: 'Chidiya Udd is an independent entertainment game by DevThrone Technologies and is not affiliated with any government agency.'
    },
    {
      title: 'Financial Features',
      status: 'None',
      detail: 'No banking, lending, cryptocurrency, payment, wallet, or real-money transaction features are included in the app.'
    },
    {
      title: 'Health Features',
      status: 'None',
      detail: 'No medical, diagnostic, fitness tracking, or health-related features or permissions are included in the app.'
    },
    {
      title: 'Category & Contact',
      status: 'Casual / Family Game',
      detail: 'Categorized under Games → Casual / Family. Official developer support is available via email, phone, and WhatsApp on this site.'
    }
  ]
}
