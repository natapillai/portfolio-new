# Natarajan Pillai — Portfolio

Personal portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Stack

- **Framework:** Next.js 15 (App Router, static export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Deployment:** Netlify (static site)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

Output goes to `out/` directory.

## Deploying to Netlify

1. Push this repo to GitHub
2. Connect the repo in Netlify
3. Build settings are already configured in `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `out`
4. Deploy

Alternatively, deploy manually:

```bash
npm run build
# Upload the `out` folder to Netlify via drag-and-drop or CLI
```


## Updating Content

All portfolio content is in `src/data/resume.ts`:

- `personalInfo` — name, email, links
- `experience` — work history
- `selectedWork` — featured projects
- `skills` — technical skills by category
- `education` — degrees

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout, metadata, fonts
│   ├── page.tsx         # Main page composing all sections
│   └── globals.css      # Theme, animations, base styles
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── AboutSection.tsx
│   ├── ExperienceSection.tsx
│   ├── SelectedWorkSection.tsx
│   ├── SkillsSection.tsx
│   ├── EducationSection.tsx
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   ├── SectionHeading.tsx
│   └── ScrollReveal.tsx
├── data/
│   └── resume.ts        # All content data
public/
├── favicon.svg
├── images/
│   ├── profile.jpg
│   ├── education/
│   └── projects/
```
