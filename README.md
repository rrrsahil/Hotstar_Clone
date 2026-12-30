# Disney+ Hotstar Clone — Interactive Streaming UI

A responsive, dark-mode **Disney+ Hotstar Web Application** clone featuring a clean semantic HTML5 layout, CSS Grid/Flexbox styling, Font Awesome 6 iconography, an auto-advancing hero banner carousel, hover-to-play studio preview cards, live movie search, persistent `localStorage` watchlist, and an interactive login modal.

---

## Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Screenshot](#screenshot)
- [Features](#features)
- [Content Categories](#content-categories)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [How to Use](#how-to-use)
- [License](#license)
- [Author](#author)

---

## Overview

**Disney+ Hotstar Clone** separates structure (`index.html`), presentation (`css/styles.css`), interactive behavior (`js/script.js`), and media assets (`assets/images/`, `assets/videos/`) into a clean, maintainable static web architecture.

Every interaction—carousel navigation, studio video previews, real-time movie filtering, watchlist updates, and login modal handling—runs instantaneously on the client side with zero page reloads.

---

## Live Demo

- **Live Link:** [Visit Hotstar Clone Live](https://your-live-demo-link.com) <!-- Replace with your deployed URL -->

---

## Screenshot

### Disney+ Hotstar Clone — Desktop Arena

![Disney+ Hotstar Clone Desktop UI](screenshot/ui.png)

---

## Features

- **Clean Modular Structure:** Separates HTML markup, CSS styling, JavaScript logic, and media assets (`assets/images/`, `assets/videos/`, `screenshot/`).
- **Dark-Mode Streaming UI:** Responsive desktop and mobile layout built with CSS Grid/Flexbox, backdrop blur navbar, and smooth hover transitions.
- **Auto-Advancing Hero Carousel:** Smooth `translateX` banner slider with previous/next controls, clickable pagination dots, and pause-on-hover behavior.
- **Hover-to-Play Studio Cards:** Interactive brand cards (`Disney`, `Star Wars`, `Marvel`, `National Geographic`, `Pixar`) that play `.mp4` previews on hover and scroll to matching sections on click.
- **Horizontally Scrollable Movie Rows:** Smooth left/right navigation buttons across **Superheroes Movies**, **Horror Shows**, and **Disney Movies** (30 titles total).
- **Real-Time Search Bar:** Filters all movie cards instantaneously by title or description with a match counter banner and one-click reset.
- **Persistent Watchlist:** Add or remove titles with `localStorage` persistence, live navbar badge counter, toast notifications, and a dedicated **My Watchlist** section.
- **Interactive Login Modal & Footer:** Accessible sign-in dialog (`Esc` and backdrop-click dismissible) and working footer/app-store links.

---

## Content Categories

| Section | Anchor | Titles Included |
|---|---|---|
| **Hero Carousel** | `#home` | Loki, Falcon and the Winter Soldier, WandaVision, Raya and the Last Dragon, Luca |
| **Featured Studios** | `#channels` | Disney, Star Wars, Marvel, National Geographic, Pixar |
| **Superheroes Movies** | `#superheroes` | Eternals, Guardians of the Galaxy Vol. 2, The Avengers, Iron Man 3, The Marvels, Shang-Chi, Doctor Strange 2, Avengers: Age of Ultron, Captain America: Civil War, Doctor Strange |
| **Horror Shows** | `#horror` | The Past, Creature 3D, EZRA, Mohini, 13B, 1920, Prey, Lift, Stree, Laxmi |
| **Disney Movies** | `#disney` | The Lion King, The Jungle Book, Aladdin, Moana, Frozen 2, Encanto, The Little Mermaid, Pirates of the Caribbean, Beauty and the Beast, Maleficent |

---

## Tech Stack

- **Markup:** Semantic HTML5
- **Styling:** CSS3 (Grid, Flexbox, Custom Transitions, Responsive Media Queries)
- **Interactivity:** Vanilla JavaScript (`ES6+`, `localStorage` API)
- **Icons & Fonts:** Font Awesome 6 (CDN) & Google Fonts (`Roboto`)

---

## Project Structure

```text
Hotstar_Clone/
│
├── index.html              # Main semantic HTML5 application page
├── LICENSE                 # MIT License
├── README.md               # Project documentation
│
├── css/
│   └── styles.css          # Responsive dark-mode streaming UI styles
│
├── js/
│   └── script.js           # Carousel, video hover, search, watchlist & modal logic
│
├── screenshot/
│   └── ui.png              # Desktop UI screenshot
│
└── assets/
    ├── images/             # Logos, banners, studio cards, posters & icons
    └── videos/             # Studio card hover preview videos (.mp4)
```

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/rrrsahil/Hotstar_Clone.git
cd Hotstar_Clone
```

### 2. Run locally

Open `index.html` directly in your browser, or serve it with Python's built-in HTTP server:

```bash
python -m http.server 8000
```

Then open your browser and visit `http://127.0.0.1:8000`.

---

## How to Use

1. Launch the app and browse the **Hero Carousel** using the left/right arrows or bottom pagination dots.
2. Hover over any **Studio Card** (`Disney`, `Star Wars`, `Marvel`, `National Geographic`, `Pixar`) to preview its video, or click to jump to its category.
3. Scroll through **Superheroes Movies**, **Horror Shows**, and **Disney Movies** using the row arrows.
4. Type in the top **Search** bar to filter titles in real time, or click **Show All** to reset.
5. Hover over any movie poster and click **Add to Watchlist** to save it, then click **Watchlist** in the navbar to view your saved collection.
6. Click **Log in** in the top-right corner to open the sign-in modal.

---

## License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

## Author

**Alok Pandit**

- GitHub: [@rrrsahil](https://github.com/rrrsahil)
