# WonderLearn — English Learning Web Application

WonderLearn is a gamified English vocabulary learning platform designed for young learners. Users progress through levels aligned with the Cambridge Young Learners English (YLE) framework — Starters, Movers, and Flyers — through image-based vocabulary quizzes, a reward system, and competitive leaderboards.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Pages and Modules](#pages-and-modules)
- [Security Notes](#security-notes)
- [License](#license)

---

## Overview

WonderLearn provides a structured, game-like learning path for children studying English vocabulary. A built-in placement test automatically assigns each user a starting level. From there, users complete timed quizzes to earn stars, which can be spent in the in-app shop. Progress is tracked persistently and visible on a global leaderboard.

Content is fully manageable through an Admin Panel, allowing administrators to create, edit, and delete levels, questions, and shop items without touching the codebase.

---

## Features

### User-Facing

- Registration and login with persistent session via `localStorage`
- Forgot password and email-based token reset flow
- Two-stage placement test (Animals, City Life) to determine starting level
- Timed, image-matching vocabulary quiz with text-to-speech pronunciation
- Star reward system: earn stars by completing lessons
- Avatar item shop: spend stars to unlock avatar cosmetics
- Real-time leaderboard with top-3 podium display and full rankings
- Dark and light mode support
- Fully responsive layout for desktop and mobile

### Administrator

- Protected Admin Panel (role-based access, admin only)
- Full CRUD for levels and their associated questions
- Full CRUD for shop items (name, price, image, color theme, tag)
- Dashboard showing total level and shop item counts

---

## Tech Stack

### Frontend

| Technology | Usage |
|---|---|
| HTML5 | Page structure — one folder per module |
| Tailwind CSS (CDN) | Utility-first styling with custom per-page theme configuration |
| Vanilla JavaScript | All interactivity and API communication |
| Google Fonts — Lexend | Primary UI typeface |
| Google Fonts — Spline Sans | Level result screen typeface |
| Google Material Symbols | Icon system |

### Backend

| Technology | Usage |
|---|---|
| Node.js | Runtime environment |
| Express.js v5 | HTTP server and REST API framework |
| MySQL2 | Relational database driver |
| bcryptjs | Password hashing |
| Nodemailer | Transactional email for password reset |
| dotenv | Environment variable management |
| cors | Cross-origin resource sharing middleware |
| body-parser | Request body parsing middleware |

---

## Project Structure

```
My_Learning_Web/
|
|-- BackEnd/
|   |-- Server.js                   Entry point. Express app setup and route mounting.
|   |-- .env                        Environment variables (not committed).
|   |-- .env.example                Template for required environment variables.
|   |-- package.json
|   |-- config/
|   |   `-- db.js                   MySQL connection pool setup.
|   |-- controllers/
|   |   |-- authController.js       Registration, login, password reset logic.
|   |   |-- userController.js       User progress, leaderboard, placement test data.
|   |   |-- shopController.js       Shop item listing and purchase logic.
|   |   |-- levelController.js      Level listing and lesson fetching.
|   |   `-- adminController.js      Admin CRUD operations for levels and shop.
|   `-- routes/
|       |-- authRoutes.js
|       |-- userRoutes.js
|       |-- shopRoutes.js
|       |-- levelRoutes.js
|       `-- adminRoutes.js
|
|-- FrontEnd/
|   |-- Login/
|   |   |-- Login.html
|   |   |-- Login.css
|   |   `-- Login.js
|   |-- Main_Menu/
|   |   |-- Main_Menu.html
|   |   |-- Main_Menu.css
|   |   `-- Main_Menu.js
|   |-- Level_Lesson/
|   |   |-- Level_Lesson.html
|   |   |-- Level_Lesson.css
|   |   `-- Level_Lesson.js
|   |-- Full_Placement_Test/
|   |   |-- Full_Placement_Test.html
|   |   |-- Full_Placement_Test.css
|   |   `-- Full_Placement_Test.js
|   |-- Shop/
|   |   |-- Shop.html
|   |   |-- Shop.css
|   |   `-- Shop.js
|   |-- Leaderboard/
|   |   |-- Leaderboard.html
|   |   |-- Leaderboard.css
|   |   `-- Leaderboard.js
|   |-- Admin_Panel/
|   |   |-- Admin_Panel.html
|   |   |-- Admin_Panel.css
|   |   `-- Admin_Panel.js
|   |-- Reset_Password/
|   |   `-- Reset_Password.html
|   `-- Levels/
|       |-- Starters_Level/
|       |   |-- Starters_Level.html
|       |   `-- Starters_Level.css
|       |-- Movers_Level/
|       |   |-- Movers_Level.html
|       |   `-- Movers_Level.css
|       `-- Flyers_Level/
|           |-- Flyers_Level.html
|           `-- Flyers_Level.css
|
|-- Database/                       SQL schema and seed files.
|-- .gitignore
`-- README.md
```

### Frontend Architecture

Each page is self-contained in its own directory following the pattern:

```
PageName/
  PageName.html    Structure and layout
  PageName.css     Page-specific styles and custom animations
  PageName.js      All business logic and API calls
```

This modular structure allows each page to be developed, debugged, and maintained independently without risk of cross-page regressions.

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- MySQL Server (local or remote)
- A Gmail account with an App Password enabled (for Nodemailer)

### Installation

**Step 1 — Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/My_Learning_Web.git
cd My_Learning_Web
```

**Step 2 — Install backend dependencies**

```bash
cd BackEnd
npm install
```

**Step 3 — Configure environment variables**

```bash
cp .env.example .env
```

Open `.env` and fill in your values. See the [Environment Variables](#environment-variables) section for details.

**Step 4 — Set up the database**

Import the SQL schema from the `Database/` folder into your MySQL server using MySQL Workbench, phpMyAdmin, or the CLI:

```bash
mysql -u root -p your_database_name < Database/schema.sql
```

**Step 5 — Start the server**

```bash
node Server.js
```

On successful startup, the terminal will print:

```
MySQL Connected Successfully
Backend Server running on port 3000
Open Login Page: http://localhost:3000/FrontEnd/Login/Login.html
```

Click the link or open it in a browser to access the application.

---

## Environment Variables

The following variables must be defined in `BackEnd/.env`:

| Variable | Description | Example |
|---|---|---|
| `DB_HOST` | MySQL server hostname | `localhost` |
| `DB_USER` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | `yourpassword` |
| `DB_NAME` | Name of the database | `wonderlearn` |
| `PORT` | Port the Express server listens on | `3000` |
| `EMAIL_USER` | Gmail address used for sending emails | `app@gmail.com` |
| `EMAIL_PASS` | Gmail App Password (not account password) | `xxxx xxxx xxxx xxxx` |

The `.env` file is excluded from version control via `.gitignore`. Use `.env.example` as a reference template when deploying to a new environment.

---

## API Reference

All API endpoints are served from the base URL `http://localhost:3000`.

### Authentication — `/api/auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user account |
| POST | `/api/auth/login` | Authenticate and retrieve user session data |
| POST | `/api/auth/forgot-password` | Send a password reset link to the user's email |
| POST | `/api/auth/reset-password` | Reset password using a valid token |

### User — `/api/user`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/user/progress` | Save a user's level and star count |
| GET | `/api/user/level-records/:userId` | Retrieve best completion times per level |

### Levels — `/api/levels`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/levels` | Retrieve all available levels |
| GET | `/api/levels/:id` | Retrieve a specific level with its questions and options |

### Shop — `/api/shop`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/shop` | Retrieve all shop items |
| POST | `/api/shop/purchase` | Process a star-based item purchase |

### Global

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/leaderboard` | Retrieve ranked user list with optional current user rank |
| GET | `/api/placement-test` | Retrieve placement test question data for both stages |
| GET | `/api/lessons/:levelId` | Retrieve lesson questions for a given level |

### Admin — `/api/admin`

> All admin routes require the requesting user to have the `admin` role.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/admin/add-level` | Create a new level with questions |
| PUT | `/api/admin/edit-level/:id` | Update an existing level and its questions |
| DELETE | `/api/admin/delete-level/:id` | Permanently delete a level |
| POST | `/api/admin/add-shop-item` | Add a new item to the shop |
| PUT | `/api/admin/edit-shop-item/:id` | Update an existing shop item |
| DELETE | `/api/admin/delete-shop-item/:id` | Permanently delete a shop item |

---

## Pages and Modules

| Page | File Path | Description |
|---|---|---|
| Login | `/FrontEnd/Login/Login.html` | Tabbed login and registration interface |
| Main Menu | `/FrontEnd/Main_Menu/Main_Menu.html` | World map, user stats header, mini leaderboard |
| Placement Test | `/FrontEnd/Full_Placement_Test/Full_Placement_Test.html` | Two-stage image quiz for automatic level assignment |
| Level Lesson | `/FrontEnd/Level_Lesson/Level_Lesson.html` | Timed vocabulary game with progress tracking |
| Shop | `/FrontEnd/Shop/Shop.html` | Avatar item store with star-based purchases |
| Leaderboard | `/FrontEnd/Leaderboard/Leaderboard.html` | Full global ranking with podium display |
| Admin Panel | `/FrontEnd/Admin_Panel/Admin_Panel.html` | Content management for levels and shop (admin only) |
| Reset Password | `/FrontEnd/Reset_Password/Reset_Password.html` | Token-validated password reset form |
| Starters Result | `/FrontEnd/Levels/Starters_Level/Starters_Level.html` | Post-placement screen for beginner level assignment |
| Movers Result | `/FrontEnd/Levels/Movers_Level/Movers_Level.html` | Post-placement screen for intermediate level assignment |
| Flyers Result | `/FrontEnd/Levels/Flyers_Level/Flyers_Level.html` | Post-placement screen for advanced level assignment |

---

## Security Notes

- The `.env` file containing database credentials and email credentials is excluded from version control via `.gitignore`. It must never be committed.
- Passwords are hashed using `bcryptjs` before being stored. Plaintext passwords are never persisted.
- Password reset tokens are time-limited and single-use.
- Admin access is controlled by a `userRole` value stored in `localStorage`. Only users with the role `admin` are granted access to the Admin Panel and its associated API routes.
- For production deployment, consider implementing server-side session management or JWT-based authentication to replace the current `localStorage` approach.

---

## License

This project was developed for educational purposes.
