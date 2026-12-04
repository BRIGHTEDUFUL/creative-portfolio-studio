# Light mode that belongs to this portfolio

## Design direction
Add a carefully designed light theme, not a colour inversion. Preserve the typography, orange identity, BE signature, centered portrait, spacing, and sketch-style project graphics.

- **Light surfaces:** neutral near-white backgrounds, white project surfaces, charcoal text, and subtle grey borders. Avoid cream, beige, or blue-tinted backgrounds.
- **Accents:** use a deeper burnt orange for readable labels and buttons; darker teal and cyan for security diagrams. Preserve the current orange-on-charcoal palette in dark mode.
- **Cinematic opening:** keep the portrait section as an intentional dark, full-width feature in both modes. The studio photo already has a dark background; this preserves the natural blend, side-aligned name, expert badge, and subtle backlight without a harsh cutout or altering your photo. In light mode, the header and following sections become light, with a clean boundary below the opening.
- **Project drawings:** switch to an architectural-paper treatment in light mode: pale drafting grid, dark interface lines, clear chart colours, and orange handwritten annotations. Preserve all existing detail.

## Toggle and behaviour
- Put a compact sun/moon icon button in the top bar, beside the existing contact/menu controls. Keep it accessible without opening the mobile menu.
- Use the same Phosphor icon family and existing button styling. Give it a tooltip and a clear accessible label describing the action: “Switch to light mode” or “Switch to dark mode.”
- Keep dark mode as the first-visit default to preserve the portfolio’s established presentation. Remember a visitor’s explicit choice on that browser.
- Apply the choice across the portfolio and Get in Touch page, including refreshes and direct page visits.
- Use a brief, restrained colour transition only when the button is pressed. No spinning icons, page-wide animation, portrait re-animation, or persistent touch effects. Respect reduced-motion preferences.

## Whole-site polish
- Check the signature, menu, buttons, badges, credentials, experience highlights, story photos, contact links, and footer in both themes.
- Tune patterns and low-opacity text for light surfaces rather than leaving washed-out details.
- Make notifications and browser-native controls follow the selected theme.
- Preserve all wording, career facts, navigation, and layouts; this change is presentation only.

## Technical approach
- Consolidate the existing colour definitions into genuine light and dark semantic tokens in the shared Tailwind v4 stylesheet. The existing `.dark` block currently contains unrelated template colours and must not become the new dark palette.
- Add one shared theme controller and one reusable header toggle. Store only this browser preference locally; no account or Cloud service is needed.
- Scope the portrait section to its own cinematic dark tokens so its text, mask, backlight, and controls remain consistent regardless of the page theme.
- Restore the saved theme before the first visible paint, with safe fallback when browser storage is unavailable. Keep initial rendered markup consistent and verify there are no hydration warnings.
- Replace fixed-colour decorative rules only where they prevent correct theming. Keep theme rules in the shared stylesheet rather than scattering overrides throughout individual sections.

## Verification before completion
- Test switching both ways, refresh persistence, direct `/contact` visits, navigation between pages, and unavailable browser storage.
- Inspect both themes at 320px and 390px phone widths, landscape phone size, your 971px preview width, and a wide desktop width.
- Confirm the extra button does not squeeze the BE signature, clip the mobile menu, or shift the header.
- Check normal text contrast against WCAG AA targets, visible keyboard focus, touch feedback, and reduced motion.
- Capture and inspect the portrait, all three project drawings, and contact page in both themes. Confirm no overflow, image failures, console errors, or dark-mode visual regressions.
- Add focused theme-behaviour tests alongside the existing tests and run them before saving the finished work.

## Scope
No new pages, rewritten content, regenerated portraits, or changes to the portfolio’s existing structure.