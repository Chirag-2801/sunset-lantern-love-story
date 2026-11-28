# Sunset Lantern Love Story

Build a polished, fully working, mobile-first romantic interactive website called “A Little Sunset Date” — a cute, dreamy date-night journey made as a surprise for my girlfriend. This must be a real interactive website, not a static landing page or a generic template.

CORE EXPERIENCE: Make it feel like she is entering a little illustrated storybook date, progressing through scenes with clear buttons and gentle transitions:
1) WELCOME / PRINCESS ARRIVAL: Full-screen sunset-sky scene. Headline: “Once upon a time… a princess was invited on a little date ✨”. Subtext: “Tonight, the world is a little softer, the sky is a little prettier, and everything is planned just for you.” A prominent button “Enter, my princess ♡”. Add tiny twinkling stars, soft clouds, floating sparkles and a subtle animated moon/sun. Use elegant, warm typography.
2) FLOWER MOMENT: Transition to a charming illustrated garden / evening street scene. Show a beautiful hand-tied bouquet (illustration or tasteful image) with petals drifting gently. Text: “First things first… these flowers are for you 🌷” and “I wish I could give you a thousand, but these are a little reminder that you deserve to feel special.” Button: “Take my hand, let’s go →”.
3) WALK TO THE RESTAURANT: A dreamy path under a peach-pink-orange-lavender sky, little glowing lanterns and stars. Show a simple illustrated restaurant glowing warmly in the distance. Text: “A little walk, a little sunset, and my favourite person beside me.” Button: “Let’s go inside ♡”.
4) RESTAURANT / LETTER REVEAL: Cozy intimate restaurant scene with candlelight, table for two, flowers in a small vase, warm window showing the sunset. Text: “I saved something for you…” Show a physical-looking folded envelope on the table. Button “Open your letter”. On click, animate the envelope opening and reveal a beautiful paper letter card. IMPORTANT: Do not invent a personal letter or pretend to know its contents. Put editable placeholder text in the letter: “[Paste the letter I already gave her here]”. Make the letter body easy for me to replace in one clearly labelled constant / data object in the code. Include a small “Close letter” / “Read again” interaction.
5) ENDING: A soft starry sunset scene with text: “And that’s the end of our little date… but I hope you know, I’d choose you in every version of this story. ♡” Add a button “Replay our little date” that resets the experience to scene 1.

VISUAL DIRECTION: The sky is the hero. Create a gorgeous sunset palette inspired by a real evening sky: dusty peach #F6B7A6, apricot #F7C59F, soft coral #E98D83, rose pink #E9A6B4, lavender #B9A8D8, dusky periwinkle #8996C8, warm cream #FFF3E6, muted plum #70536F. Use layered gradients blending peach → pink → lavender → dusky blue, soft glowing horizon, translucent clouds, tiny stars, subtle grain texture. Aesthetic should be romantic, delicate, Pinterest-worthy, dreamy and premium — NOT childish, neon, overly saturated, or cluttered. Use a mix of elegant serif display typography and clean rounded sans-serif body text. Use rounded translucent glass-like cards, delicate borders, soft shadows, little heart details and tasteful floral illustrations.

INTERACTION / QUALITY:
- Build as a guided scene-by-scene journey with smooth crossfade/slide transitions and a small progress indicator (e.g. 1 of 5) that does not spoil the story.
- All buttons must work; scene progression and replay must work.
- Add subtle ambient motion: drifting clouds, twinkling stars, floating flower petals, candle flicker. Respect prefers-reduced-motion.
- Optional gentle background instrumental audio only if it can be implemented with a clear mute/unmute control and no autoplay with sound; otherwise omit audio.
- Make the whole experience beautiful and usable on iPhone, Android and desktop. Mobile layout is the priority; no horizontal overflow; comfortable tap targets.
- Keep contrast readable, keyboard accessible, semantic HTML and good performance.
- Use CSS illustrations / gradients where possible rather than random unrelated stock photos. If using images, keep them cohesive with the illustrated dreamy storybook aesthetic.
- No login, no database, no forms, no pricing, no generic navbar, no unnecessary footer, no fake booking flow.
- Do not stop after scaffolding. Implement all scenes, styling, animations and working interactions, then check the app for errors and fix them.
- Keep the girlfriend’s name and the letter text easy to customize near the top of the code. Use a tasteful default salutation “My princess” if no name is supplied.
The final result should feel like a tiny interactive romantic date story, with a breathtaking sunset-sky atmosphere and a genuinely sweet emotional progression.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://sunset-lantern-love-story.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/dc1bfe36-2a66-4a77-be01-1a549f3acd54).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
