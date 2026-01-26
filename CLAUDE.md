# CSS Zen Garden Architecture & Design Philosophy

## Project Overview

A personal artist portfolio website built with SvelteKit following the **CSS Zen Garden philosophy**: completely redesignable through CSS alone, without changing HTML structure.

## Architecture Principles

1. **Semantic HTML** - Class names reflect component identity (`.work-card`, `.exhibition-item`), not presentation
2. **Design Tokens First** - All design decisions (colors, spacing, typography) are CSS variables
3. **Component-Based** - Reusable, predictable component styles
4. **Responsive by Default** - Media queries live in CSS, not HTML
5. **Minimal Scoped Styles** - Layout/structural CSS for specific instances lives in Svelte `<style>` blocks

## CSS File Structure

```
src/styles/
  tokens.css                # Default design tokens
  reset.css                 # Default HTML resets & typography
  components.css            # Default components
  layout.css                # Default layout utilities

  tokens-brutalist.css      # Brutalist theme tokens
  reset-brutalist.css       # Brutalist typography & resets
  components-brutalist.css  # Brutalist component styling
  layout-brutalist.css      # Brutalist layout
```

## Theme System

This site supports multiple complete themes. To switch themes, replace the imports in `app.scss`:

**Default theme:**

```scss
@import './styles/tokens.css';
@import './styles/reset.css';
@import './styles/layout.css';
@import './styles/components.css';
```

**Brutalist theme:**

```scss
@import './styles/tokens-brutalist.css';
@import './styles/reset-brutalist.css';
@import './styles/layout-brutalist.css';
@import './styles/components-brutalist.css';
```

### Creating New Themes

1. Create four new files: `tokens-[name].css`, `reset-[name].css`, `layout-[name].css`, `components-[name].css`
2. Update `src/app.scss` to import the new theme files
3. All HTML remains unchanged - only CSS varies

### Brutalist Theme Features

- **Dark aesthetic** - Near-black background with white text
- **Monospace typography** - Courier New for authenticity
- **Raw styling** - No rounded corners, bold borders
- **High contrast** - Strong visual hierarchy
- **Uppercase headings** - Letters-spaced, aggressive typography
- **Interactive feedback** - Hover states with displacement and visual effects

## Design Token System

All design decisions are defined as CSS variables in `tokens.css`:

```css
/* Colors */
--color-primary: ... --color-text: ... --color-bg: ... /* Spacing Scale */ --space-xs: 0.25rem;
--space-sm: 0.5rem;
--space-md: 1rem;
--space-lg: 2rem;

/* Typography */
--font-sans: ... --font-size-base: ... --font-size-lg: ...;
```

Dark mode is handled via `@media (prefers-color-scheme: dark)` - only token values change, never HTML.

## When to Put CSS Where

| Location         | Use Case                                                  |
| ---------------- | --------------------------------------------------------- |
| `tokens.css`     | Design decisions (colors, spacing scale, type scale)      |
| `reset.css`      | Base HTML typography, resets                              |
| `components.css` | Reusable component styles (`.work-card`, `.button`, etc.) |
| `layout.css`     | Layout patterns (`.container`, `.grid-2col`, etc.)        |
| Svelte `<style>` | Layout/positioning specific to that component instance    |

### Example: Work Card Component

`components.css`:

```css
.work-card {
	background: var(--color-card-bg);
	padding: var(--space-lg);
	border-radius: var(--radius-md);
}

.work-card-thumb {
	margin-bottom: var(--space-md);
}
```

`works/+page.svelte`:

```svelte
<div class="work-card">
	<div class="work-card-thumb">...</div>
</div>

<style>
	.work-card {
		display: flex;
		gap: var(--space-lg);
	}
	.work-card-thumb {
		width: 30%;
	}
</style>
```

## Future Theme Switching

When implementing theme switching:

1. Keep `components.css` + `reset.css` + `layout.css` unchanged
2. Create alternate token files: `tokens-brutalist.css`, `tokens-2025.css`, etc.
3. Use JavaScript to swap the loaded tokens file
4. All themes work with identical HTML

## Adding New Styles

- **New component?** → `components.css` with semantic class name
- **New layout pattern?** → `layout.css` (or Svelte file if page-specific)
- **New design value?** → Add CSS variable to `tokens.css`, use everywhere
- **Instance-specific styling?** → Use Svelte `<style>` block

## Current Components

- `.work-card` - Individual work in the gallery
- `.exhibition-item` - Exhibition entry with venue, location, dates
- `.section` - Page section wrapper
- `.container` - Content wrapper with max-width
- `.grid-year` - CV layout with year column

## Tech Stack

- Frontend: Svelte 5 + SvelteKit
- Styling: Plain CSS with design tokens
- Fonts: Roboto Condensed via @fontsource
- Images: @sveltejs/enhanced-img
- Hosting: GitHub Pages

## Code Conventions

- Indentation: tabs
- Component naming: PascalCase (Svelte components)
- Class naming: kebab-case, semantic (component-part format)
- Modern CSS (grid, flexbox, custom properties)

## Important Constraints

- No Tailwind or utility-first CSS
- No heavy CSS frameworks (Pico removed)
- Write good, semantic HTML that works without CSS
- Keep CSS files small and maintainable
- Theme-switching should work by swapping tokens file only

## Development Commands

- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run check` - Type check and lint
