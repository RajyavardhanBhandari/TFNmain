# TFN Main — UI Design System

## Brand direction

TFN should feel like a premium, calm, human and builder-first ecosystem: editorial confidence without looking like a bank, enterprise CRM or generic social network.

### Logo rules

- Use the supplied master wordmark assets in `assets/tfn-logo.webp` (dark mark for light surfaces) and `assets/tfn-logo-white.webp` (white mark for dark surfaces).
- Preserve the supplied serif TFN lettering, orange-to-golden underline, terminal circular dot and letter-spaced **THE FOUNDER NATION** tagline as one indivisible lockup.
- Never recreate, retype, crop or substitute the mark with emoji, generic typography or a text approximation.

## Visual foundations

- Warm neutral canvas (#F6F6F2), white cards, dark forest/charcoal feature surfaces.
- Orange is for primary actions and moments of emphasis; gold is a supporting accent, not a second primary color.
- Role workspaces may use muted supporting tints, but the TFN base interface remains consistent.
- Display headings use an editorial serif; interface copy uses DM Sans with system fallbacks.
- Use readable body type, restrained shadows, clear border contrast and 12–16px radii.
- Avoid attention-grabbing badges for ordinary metadata. Reserve status colors for meaningful workflow states.

## Layout

- Desktop: role navigation, centered content column and contextual right rail.
- Tablet: content-first layout with mobile navigation replacing the left rail before the viewport becomes cramped.
- Mobile: compact branded top bar, comfortable one-column content, 44px minimum action targets and fixed bottom navigation with safe-area support.
- Keep headings and primary actions in a consistent position.
- Use reusable cards, opportunity rows, event rows, profile sections, dialogs, forms and empty states.

## Interaction patterns

- Global search is available from the top bar; Cmd/Ctrl + K focuses it.
- Workspace switcher exposes only roles assigned to the authenticated account. Switching a workspace never grants a role.
- Follow, connect and message remain distinct actions. The UI must not display Connect where the role model disallows it.
- Dating is opt-in and separate from professional/social inbox contexts. Context transfers require mutual consent.
- Event co-attendance never auto-creates a connection.
- Forms have clear labels, required states, feedback and cancel/submit actions.
- Dialogs support Escape-to-close and a clear dismissal action.
- Toast messages use an accessible live status region.

## Accessibility and responsive requirements

- Semantic headings, landmarks, descriptive page titles and a skip-to-content link.
- Visible keyboard focus, accessible names on icon controls and current-page indication in navigation where practical.
- Strong contrast for body copy and metadata; do not rely on color alone for status.
- Respect reduced-motion preferences.
- No horizontal overflow at narrow viewport widths.
- Use explicit labels and keyboard-operable interaction for every form control.

## Product integrity

The app may show clearly labelled sample data in preview mode. Sample metrics, people, events and messages must never be represented as live platform activity. Authentication, role authorization, private member data and moderation must never be simulated as production security controls.