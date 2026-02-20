export const hero = {
  badge: 'Free PDF — 50 Recipes Inside',
  headline: 'Stop guessing.\nStart prompting like a chef.',
  subheadline:
    'The Prompt Chef is a free cookbook of battle-tested prompt recipes you can copy, paste, and customize — for ChatGPT, Claude, Midjourney, and more.',
  bullets: [
    '50 ready-to-use prompt recipes across social, image & video',
    'A 6-part "recipe format" that makes every prompt repeatable',
    'Variation tags so you can remix any recipe for your style',
  ],
  microcopy: 'Free PDF. No spam. Unsubscribe anytime.',
};

export const whatYouGet = {
  badge: 'What\'s Inside',
  headline: 'What you\'ll get in the Cookbook',
  subheadline:
    'Three sections packed with practical, copy-paste prompts — not theory.',
  cards: [
    {
      icon: 'recipe',
      title: '50 Prompt Recipes',
      description:
        'Each recipe is a complete, tested prompt you can copy into any AI tool and get results immediately. No tweaking needed.',
    },
    {
      icon: 'ingredient',
      title: 'The 6-Part Format',
      description:
        'Every recipe follows the same Dish → Taste Test structure so you learn the pattern, not just the prompt. Build your own recipes in minutes.',
    },
    {
      icon: 'variation',
      title: 'Variation Tags',
      description:
        'Each recipe comes with remix suggestions — swap the tone, audience, or format to create dozens of variations from a single recipe.',
    },
  ],
};

export const recipeFormat = {
  badge: 'The Framework',
  headline: 'The PromptChef recipe format',
  subheadline:
    'Every recipe follows the same 6-part structure. Learn it once, use it everywhere.',
  items: [
    {
      number: '01',
      emoji: '🍽️',
      title: 'Dish',
      subtitle: 'What you\'re making',
      description: 'The output format — a LinkedIn post, a product photo, a 30-second Reel. Name the dish before you cook it.',
    },
    {
      number: '02',
      emoji: '🧑‍🍳',
      title: 'Diner',
      subtitle: 'Who it\'s for',
      description: 'Your target audience. The more specific the diner, the more tailored (and effective) the dish.',
    },
    {
      number: '03',
      emoji: '🌶️',
      title: 'Flavor',
      subtitle: 'The tone & style',
      description: 'Casual? Authoritative? Cinematic? Flavor is what separates generic AI slop from content that feels like yours.',
    },
    {
      number: '04',
      emoji: '📋',
      title: 'Diet',
      subtitle: 'The constraints',
      description: 'Word count, format rules, things to avoid. Constraints don\'t limit creativity — they focus it.',
    },
    {
      number: '05',
      emoji: '🎨',
      title: 'Plating',
      subtitle: 'The structure',
      description: 'How the output is organized — sections, bullet points, visual layout. Good plating makes good content scannable.',
    },
    {
      number: '06',
      emoji: '✅',
      title: 'Taste Test',
      subtitle: 'The quality check',
      description: 'Built-in evaluation criteria so the AI self-reviews before serving. Catches 80% of issues on the first pass.',
    },
  ],
};

export const tableOfContents = {
  badge: 'Full Menu',
  headline: 'Pick your outcome.\nCopy the recipe.',
  subheadline: 'Every recipe is tagged by category so you can jump straight to what you need.',
  columns: [
    {
      icon: 'social',
      title: 'Social Copy',
      subtitle: '20 recipes',
      items: [
        'The Viral Hook Generator',
        'The Thread Architect',
        'The LinkedIn Story Post',
        'The Contrarian Take',
        'The Carousel Script',
        'The Community Question',
        'The Launch Announcement',
        'The Testimonial Amplifier',
        'The Trend Jacker',
        'The Value Bomb List',
        'The Personal Story Arc',
        'The CTA Closer',
        'The Twitter/X Banger',
        'The Newsletter Intro',
        'The Poll Provocateur',
        'The Case Study Breakdown',
        'The Hot Take Framework',
        'The Engagement Bait Reformer',
        'The Mic Drop Closer',
        'The Content Repurposer',
      ],
    },
    {
      icon: 'image',
      title: 'Image Prompts',
      subtitle: '16 recipes',
      items: [
        'The Product Hero Shot',
        'The Lifestyle Flat Lay',
        'The Brand Mood Board',
        'The Social Media Graphic',
        'The Before/After Split',
        'The Infographic Layout',
        'The Portrait Enhancer',
        'The Scene Setter',
        'The Texture & Pattern',
        'The Logo Concept Generator',
        'The Book Cover Designer',
        'The Thumbnail Creator',
        'The Abstract Background',
        'The Character Illustration',
        'The Stock Photo Replacement',
        'The Meme Template',
      ],
    },
    {
      icon: 'video',
      title: 'Video Scripts',
      subtitle: '14 recipes',
      items: [
        'The 30-Second Reel',
        'The Explainer Script',
        'The Tutorial Walkthrough',
        'The Talking Head Outline',
        'The B-Roll Shot List',
        'The Podcast Intro',
        'The YouTube Intro Hook',
        'The Product Demo Script',
        'The Testimonial Interview Guide',
        'The Webinar Opener',
        'The TikTok Series Planner',
        'The Documentary Mini-Script',
        'The Sales Video Script',
        'The Course Module Outline',
      ],
    },
  ],
};

export const sampleRecipe = {
  badge: 'Sample Recipe',
  headline: 'The Viral Hook Generator',
  category: 'Social Copy',
  recipeNumber: 'Recipe #01',
  intro: 'Generate scroll-stopping opening lines for any social platform. Uses psychological triggers (curiosity gap, pattern interrupt, emotional hook) to maximize stop-rate.',
  prompt: `You are an expert social media copywriter who specializes in writing viral hooks.

**Dish:** Write 5 scroll-stopping hook variations for a social media post.

**Diner:** [TARGET AUDIENCE] who are scrolling [PLATFORM] during their morning commute or lunch break.

**Flavor:** Conversational, punchy, and slightly provocative. Each hook should create a curiosity gap that makes the reader think "wait, what?" Use pattern interrupts — start with something unexpected.

**Diet:**
- Each hook must be under 15 words
- No clickbait — the post must deliver on the hook's promise
- Avoid overused phrases: "game-changer," "you won't believe," "here's the thing"
- Include at least one hook that uses a specific number or statistic

**Plating:**
For each hook, provide:
1. The hook line itself
2. [In brackets] the psychological trigger it uses
3. A one-sentence suggestion for the post body direction`,
  blurredPrompt: `**Taste Test:**
Before presenting your hooks, verify each one:
- [ ] Creates genuine curiosity (not just clickbait)
- [ ] Is under 15 words
- [ ] Would make YOU stop scrolling
- [ ] Works without context (standalone in a feed)
- [ ] Matches the specified platform's culture`,
  variations: ['LinkedIn', 'Twitter/X', 'Instagram', 'B2B SaaS', 'Personal Brand'],
};

export const closeCta = {
  headline: 'Get the Cookbook\nin 10 seconds',
  subheadline: 'Drop your email below and the full 50-recipe PDF lands in your inbox. Free forever.',
  microcopy: 'Free PDF · No spam · Unsubscribe anytime',
};

export const footer = {
  copyright: `© ${new Date().getFullYear()} The Prompt Chef. Made with good taste.`,
};
