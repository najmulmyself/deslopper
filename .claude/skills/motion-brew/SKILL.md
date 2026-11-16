---
name: motion-brew
description: Use Motion Brew React components to add considered, accessible motion to a React and Tailwind CSS v4 interface.
---

# Motion Brew

This is a local usage skill based on Motion Brew's published npm documentation,
not an upstream-authored skill. Official sources: https://motion-brew.com and
https://www.npmjs.com/package/motion-brew. Components are MIT licensed by Md Eftakher.

## Find a component

Use the Motion Brew MCP tools when connected: `search_components`,
`get_component`, `get_install_plan`, and `get_setup`. Global Codex setup:

```sh
codex mcp add motion-brew --url https://motion-brew.com/mcp
```

If the endpoint is unavailable, inspect the installed package README and
`dist/components/<component>/<component>.d.ts` for real props. Do not invent APIs.

## Integrate

- Inspect the project's design language first. Select interactions that clarify
  an action or explain a change; keep the existing typography, palette, and copy.
- Install `motion-brew` and only the animation engines needed by selected
  components. Most use `motion`; some require GSAP or Three.js.
- Import individual paths, e.g. `motion-brew/annotation-text`, never the root
  barrel, which requires every optional engine.
- In the global Tailwind v4 CSS, add `@source` pointing to
  `node_modules/motion-brew/dist`, relative to that CSS file.
- Package entry points already declare `"use client"`. Keep static page content
  on the server and use small client boundaries for interaction.
- Read the component's types and implementation before overriding styles.
  Adapt defaults to the project's tokens with `className` or scoped CSS.

## Verify

- Preserve link destinations, accessible names, focus states, and keyboard access.
- Verify desktop and narrow mobile layouts, touch behavior, and no overflow.
- Check `prefers-reduced-motion: reduce` in a browser; don't rely on the package's
  description alone. Decorative motion should settle immediately in that mode.
- Run the project's lint and production build, and exercise changed interactions
  in its existing browser runner or Playwright.

## Deslopper

Use warm paper, ink, and red pencil tokens. Pen marks belong on specific edits.
Keep magnetic movement small and disable spotlight effects. Favor quiet FAQ
transitions over glows, perpetual motion, 3D cards, or unrelated demo content.
