# Assignment 7 — Authentication System (Task Manager)

Extended copy of **Assignment 6** with a full client-side **authentication system**, **Remember User** storage switching, **password strength meter**, and **simulated JWT session inspection**.

## Live Demo
- **Deployment:** https://debanjan-ti.github.io/assignment-07-auth-task-manager/
- **Repository:** https://github.com/debanjan-ti/assignment-07-auth-task-manager

## Demo Accounts
| Username | Password | Role |
|---|---|---|
| `debanjan` | `TaskFlow@2026` | Student Admin |
| `reviewer` | `Demo#2026` | Reviewer |

*(One-click fill buttons are also provided on the Login page.)*

## Features
- **Protected Dashboard & Routes**: redirects unauthenticated users to `/login` and returns them to their original target path after sign-in
- **Validation**: required username & password checks plus live 5-rule **Password Strength Meter** (`Weak`, `Fair`, `Good`, `Strong`)
- **Remember User**: stores the simulated token in `localStorage` (7-day expiry) when checked, or `sessionStorage` (2-hour expiry) when unchecked
- **JWT Token Simulation** (`/session`): generates and decodes a 3-part Base64URL token (`header.payload.signature`) with copy button and expiry metadata
- Full task CRUD, nested/dynamic routes (`HashRouter`), and distinct dark emerald-charcoal UI

> Note: Authentication and JWT signing are simulated client-side strictly for academic demonstration.

## Tech Stack
- React 18 + React Router v6
- Web `localStorage` / `sessionStorage`
- Vite 6

## Run Locally
```bash
npm install
npm run dev
```
