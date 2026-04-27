# ✦ NovaMind — AI Content Generator

A clean, modern frontend tool that generates written content using JavaScript.  
No frameworks. No installs. Just open the file and use it.

The live link of the app : https://novamindaicontentgenerator.netlify.app/#
---

## What It Does

You type a topic, choose what kind of content you want and what tone to use, then click **Generate**.  
The tool produces a full piece of text — a blog post, social media caption, email, or tagline — and types it out on screen like a real AI tool.

---

## Live Preview

> Open `index.html` in any browser. That's it. No server needed.

---

## Features

| Feature | How It Works |
|---|---|
| **Topic Input** | Type any subject, keyword, or idea |
| **4 Content Types** | Blog Post, Social Media, Email, Tagline |
| **4 Writing Tones** | Professional, Casual, Persuasive, Witty |
| **Loading Animation** | Triple spinning rings + bouncing dots + cycling status messages |
| **Typewriter Effect** | Output appears word-by-word, like real AI typing |
| **Copy Button** | Copies the full result to your clipboard instantly |
| **Regenerate Button** | Runs generation again on the same topic for a fresh variation |
| **Word Count** | Shows how many words were generated |
| **Clear Button** | Appears as you type, clears the input field |
| **Enter Key Support** | Press Enter instead of clicking Generate |
| **Input Validation** | Input box flashes pink if you click Generate with nothing typed |
| **Responsive Design** | Works on mobile and desktop |

---

## File Structure

```
upwork-3/
│
├── index.html      ← The page structure (layout, buttons, sections)
├── style.css       ← All the visual design (colors, animations, spacing)
├── script.js       ← All the logic (generation, typing effect, copy, tabs)
└── README.md       ← This file
```

### What each file does

**`index.html`**  
Sets up every section you see on the page:
- The header with logo and nav
- The hero headline
- The main card (tabs, input, tone selector, output area)
- The stats bar at the bottom
- Connects to `style.css` and `script.js`

**`style.css`**  
Controls everything visual:
- Dark background with animated purple/cyan/pink gradient blobs
- Card layout, spacing, and borders
- All animations: spinner rings, bouncing dots, floating icon, typewriter cursor, button hover effects
- Fully responsive with a `@media` query for small screens

**`script.js`**  
Controls everything that happens:
- Tracks which content type and tone are selected
- Runs the generation when you click Generate or press Enter
- Cycles through loading messages while "generating"
- Builds the actual content using template functions and tone factories
- Runs the typewriter effect word-by-word
- Handles the Copy button with `navigator.clipboard.writeText()`
- Handles the Clear button, Regenerate button, and input validation

---

## How Content Generation Works

There is no external AI API. The content is built using JavaScript logic inside `script.js`.

Here is the flow:

```
User types topic
        ↓
User selects Content Type  (Blog / Social / Email / Tagline)
        ↓
User selects Tone          (Professional / Casual / Persuasive / Witty)
        ↓
generate() function runs
        ↓
Shows loader + cycles status messages
        ↓
Waits 1.4 – 2.2 seconds (simulates API delay)
        ↓
buildContent(topic, type, tone) is called
        ↓
Picks the right template + tone factory
        ↓
Returns a full piece of text
        ↓
typewriterEffect() types it out word-by-word
        ↓
Word count updates, Copy and Regenerate buttons appear
```

### Content combinations

The system has **4 tones × 4 content types = 16 unique output styles**.  
Each tone factory returns three parts: `intro`, `body`, and `cta` (call to action).  
Each content type template assembles those parts differently — emails get a Subject line and sign-off, taglines get quote formatting, social posts get hashtags, etc.

Multiple intro options are stored in arrays and one is picked randomly each time, so Regenerate can produce a variation.

---

## How to Use It

1. Open `index.html` in your browser (double-click the file)
2. Type a topic into the input field — for example: `productivity hacks`, `sustainable fashion`, `remote work`
3. Click a **content type tab** (Blog Post is selected by default)
4. Click a **tone button** (Professional is selected by default)
5. Click **Generate** (or press Enter)
6. Wait for the animation, then read the result
7. Click **Copy** to copy the text, or **Regenerate** to get a new variation

---

## How to Upgrade to a Real AI API

Right now the content is generated with local JavaScript templates.  
To connect a real AI (like OpenAI), you would replace the `buildContent()` call inside `generate()` in `script.js`.

Here is a basic example using the OpenAI API:

```js
// Replace this line inside generate():
const content = buildContent(topic, activeType, activeTone);

// With this:
const response = await fetch('https://api.openai.com/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer YOUR_API_KEY_HERE`
  },
  body: JSON.stringify({
    model: 'gpt-3.5-turbo',
    messages: [
      {
        role: 'user',
        content: `Write a ${activeType} about "${topic}" in a ${activeTone} tone.`
      }
    ]
  })
});
const data = await response.json();
const content = data.choices[0].message.content;
```

> **Note:** Never expose your API key in public frontend code.  
> For production, send the request through your own backend server instead.

Free alternatives you can use without a paid key:
- **Quotable API** (`https://api.quotable.io`) — random quotes by topic (great for taglines)
- **Dummy text APIs** — for testing layouts
- **Gemini API** (Google) — has a free tier

---

## Tech Stack

| Technology | Used For |
|---|---|
| HTML5 | Page structure and semantic layout |
| CSS3 | Styling, animations, responsive design |
| Vanilla JavaScript | Logic, DOM manipulation, async/await |
| Fetch API | Ready to connect to any external API |
| Clipboard API | `navigator.clipboard.writeText()` for the Copy button |

No libraries. No frameworks. No `npm install`. No build step.

---

## Browser Support

Works in all modern browsers:
- Chrome / Edge (recommended)
- Firefox
- Safari

---

## Project Info

- **Project:** Portfolio Project 3 — AI-Powered Content Generator UI
- **Stack:** HTML · CSS · JavaScript
- **Purpose:** Frontend portfolio piece demonstrating API integration patterns, async JavaScript, UI/UX design, and component-based thinking without a framework
