# AirVault

AirVault is a responsive trade-supply storefront concept for Advanced Air Parts Pty Ltd, based in Guildford, NSW. It presents HVAC spare parts, air filtration media, compressors, fan motors, capacitors, and refrigeration brassware for licensed Australian tradespeople.

## Frontend

- React, TypeScript, Vite, and Tailwind CSS v4
- Shared Tailwind layout components in `src/components/`:
  - `Header` — responsive navigation header with logo, link routes prop, action buttons, and mobile menu drawer
  - `Footer` — brand footer with navigation links and the Guildford NSW 2161 address; ABN and phone are omitted until supplied
  - `Button` — reusable primary, secondary, outline, and text button/link component with configurable label and icons
  - `Input` — accessible text/search/email/tel input component with label, helper text, icon, and validation error state
  - `Modal` — accessible dialog with Escape/backdrop close, scroll lock, and flexible footer/content
  - `StickyCallButton` — responsive sticky trade-support link (can be configured as a telephone link when a number is supplied)
  - `Logo` — shared AirVault brand mark and wordmark
- Delivery messaging for Australia Post and StarTrack

## Development

```sh
npm install
npm run dev
```

## Checks

```sh
npm run lint
npm run build
```

The current frontend is a presentation layer. Product data, authentication, trade pricing, order placement, and shipping integrations are not connected to backend APIs yet.
