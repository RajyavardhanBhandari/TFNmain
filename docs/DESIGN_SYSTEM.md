# TFN Main — UI Design System

## Direction

Premium, calm, human and builder-first. The interface should feel like one connected ecosystem, not a collection of unrelated products.

## Visual foundations

- Warm neutral canvas with white surfaces.
- TFN orange and golden accents for primary actions and highlights.
- Forest / charcoal surfaces for hero sections and deep-focus areas.
- Serif display typography for editorial headings; highly legible sans-serif for interface copy.
- Restrained shadows, thin borders and medium corner radii.
- Avoid attention-grabbing badges for every metadata item; use status indicators only when they communicate real state.

## Layout

- Desktop: workspace navigation, centered content column and contextual right rail.
- Tablet: compact workspace navigation, content-first layout.
- Mobile: dedicated bottom navigation, mobile workspace switcher and single-column cards.
- Consistent page heading, eyebrow, description and primary action placement.
- Reusable cards, metric tiles, people cards, opportunity rows, event rows, profile sections, forms, modals and empty states.

## Interaction patterns

- Search is available from the global top bar.
- Workspace switcher exposes role-specific navigation; production workspaces must reflect approved roles only.
- Shared common actions use consistent patterns and terminology.
- Forms provide labels and visible focus states.
- Modals support escape-to-close and a clear cancel / submit choice.
- Toast messages use an accessible live status region.
- Mobile navigation exposes Home, Discover, Connect, Inbox and Profile, with the menu opening the workspace switcher.

## Accessibility and responsive requirements

- Semantic headings and landmarks.
- Keyboard focus indicators.
- Accessible names for icon-only controls.
- Text contrast appropriate for body copy and metadata.
- Reduced-motion preference respected.
- No horizontal overflow at narrow viewport widths.
- Form controls have explicit labels and keyboard-operable interaction.

## Product integrity

The current UI is a browser-local preview. Demo actions must not be represented as real user or organization actions. Authentication, role authorization, private member data and moderation must never be simulated as security controls in a production environment.
