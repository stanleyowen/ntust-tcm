# Traditional Chinese Medicine (TCM) Web Application

![Project Logo](public/favicon.png)

> **Archived:** this project is no longer maintained. The site stays online for reference only, and its contact form is disabled.

## Overview

This project is a web application that explores the rich history, profound knowledge, and holistic healing practices of **Traditional Chinese Medicine (TCM)**. It is designed as a school project to combine technology and traditional Chinese medicine concepts, providing an engaging and educational experience for users.

The application is built using **React**, **Material-UI**, and other modern web technologies, and it is deployed on **Netlify**.

---

## Features

- **History of TCM**: Learn about the origins and evolution of Traditional Chinese Medicine.
- **Medical Books**: Explore ancient medical texts like:
  - _The Yellow Emperor's Inner Classic_
  - _The Classic of Nan-Ching_
  - _Shennong's Materia Medica_
  - _Treatise on Febrile Disease Caused by Cold_
- **TCM Practices**: Discover techniques like acupuncture, moxibustion, and herbal remedies.
- **Interactive Charts**: Visualize concepts like the _Life Nourishing in 12 Two-Hour Periods_.
- **Modern Integration**: Learn how AI and modern technology are enhancing TCM practices.
- **Responsive Design**: Fully optimized for desktop and mobile devices.

---

## Technologies Used

- **Frontend**:
  - React
  - Material-UI (MUI)
  - React Router
- **Deployment**:
  - Netlify
- **Styling**:
  - CSS-in-JS (via Material-UI)
- **Icons**:
  - Material Icons

---

## Image Credits

These images, from Wikimedia Commons, replace originals that are no longer available. They were resized and recompressed.

| File (`src/assets/images/`) | Source | License |
| --- | --- | --- |
| `tcm-herb-drawers.jpg` | [TCM herbs 3](https://commons.wikimedia.org/wiki/File:TCM_herbs_3.jpg), ProjectManhattan | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| `zhang-zhongjing.jpg` | [Woodcut of Zhang Zhongjing](https://commons.wikimedia.org/wiki/File:Chinese_woodcut,_Famous_medical_figures;_Zhang_Zhongjing_Wellcome_L0039319.jpg), Gan Bozong / Wellcome Collection | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| `shennong.jpg` | [Shennong](https://commons.wikimedia.org/wiki/File:Chinese_god_Shen_Nun,_Painting_by_Nobukata.jpg), Hasegawa Nobukata | Public domain |
| `nine-ancient-needles.jpg` | [The nine ancient acupuncture needles](https://commons.wikimedia.org/wiki/File:The_nine_ancient_acupuncture_needles,_17th_Chinese_%28detail%29_Wellcome_L0034712.jpg), Wellcome Collection | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| `metal-acupuncture-needles.jpg` | [Korean acupuncture needle set](https://commons.wikimedia.org/wiki/File:Korean_acupuncture_needle_set.jpg), 국립국어원 (National Institute of Korean Language) | [CC BY-SA 2.0 KR](https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en) |

---

## Installation

To run this project locally, follow these steps:

1. Clone the repository:
   ```bash
   git clone https://github.com/stanleyowen/ntust-tcm.git
   cd ntust-tcm
   ```

---

## Project Structure

```plaintext
src/
├── assets/                # Images and static assets
├── components/            # Reusable React components
├── layouts/               # Page layouts and sections
│   ├── sections/          # Specific sections like medical books, history, etc.
│   └── components/        # Shared layout components
├── pages/                 # Main pages of the application
│   ├── LandingPages/      # Pages like History, Author, etc.
│   └── Presentation/      # Presentation-related sections
├── routes.js              # Application routes
├── index.js               # Entry point
├── App.js                 # Main application component
└── README.md              # Project documentation
```
