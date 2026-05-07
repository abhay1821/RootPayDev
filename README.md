# RootDev Create Account Flow

This implementation focuses on a clean front-end architecture for a multi-step account creation experience, with clear separation between UI, state, and business logic.

## Architecture Decisions

### 1) Single-page, state-driven flow

The Create Account experience is implemented as a single page (`CreateAccountPage`) with step-based rendering.  
Reason:

- the journey is a connected form flow, not independent pages
- step transitions depend on shared form state and validation context
- keeping it in one page avoids unnecessary route complexity and data passing

### 2) Layered component strategy (global vs page-level)

The project uses two component layers intentionally:

- Global reusable components in `src/components/`
  - examples: `FormTextField`, `StepActionButton`, `AccountSuccessDialog`
  - reason: these are generic UI primitives that can be reused across pages/features
- Page-scoped components in `src/pages/createAccount/components/`
  - examples: `OtpMobileStep`, `OtpCodeStep`, `NameStep`, `PasswordStep`, `AccountTypeOption`
  - reason: these are flow-specific building blocks used only inside Create Account

This keeps shared UI discoverable while preventing page-specific code from leaking into global scope.

### 3) Service-oriented logic split

Business/state logic is extracted from page UI into services:

- `createAccountService.ts`
  - flow constants and progression logic
  - validation result handling (`resolveContinueAction`)
- `createAccountState.ts`
  - reducer, action types, and initial state for the full flow

Reason:

- page file stays focused on rendering and event wiring
- logic becomes easier to test and maintain
- reduces UI file clutter as the flow grows

### 4) Utilities for static or cross-cutting concerns

Inside `src/pages/createAccount/utils/`:

- `createAccountStyles.ts` for static style tokens/objects
- `createAccountSchemas.ts` for Zod validation schemas

Reason:

- avoids inline noise in components
- centralizes styling and validation changes
- improves consistency and readability

## Folder Structure Rationale

```text
src/
  components/                 # global reusable UI components
  pages/
    createAccount/
      components/             # flow-scoped reusable parts
      services/               # flow logic and state management
      utils/                  # styles, schemas, static helpers
      CreateAccountPage.tsx   # orchestration and rendering
  theme/
```

## Interaction and UX Implementation

The flow includes:

- validation and error states (Zod + field-level helper messages)
- hover/focus/active interaction states
- loading state on Continue action
- subtle micro-animations for step/content transitions
- responsive adjustments across steps

## Enhancements Already Applied

- reducer-based centralized state architecture
- service extraction to keep UI layer clean
- shared reusable input/button/dialog primitives
- Vercel-ready setup via `vercel.json` (Vite build + SPA rewrite)

## Possible Enhancements

- Add reducer/action unit tests to validate step transitions and error handling.
- Add integration tests for the full multi-step flow (happy path + validation failures).
- Add input masking/formatting for mobile number and better OTP accessibility hints.
- Add internationalization support for labels, validation messages, and dialog content.
- Apply route-level code splitting/lazy loading to reduce initial JS bundle size.
- Can be made more responsive across additional device sizes and edge-case screen widths.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
