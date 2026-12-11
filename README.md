# Sani Aliyu Muhammad — Personal Portfolio

A modern, fast, and responsive personal portfolio showcasing my work, skills, and experience as a **Software Engineer and Frontend Developer**.

🌐 **Live Website:** [sani-jet.vercel.app](https://sani-jet.vercel.app/)  
💻 **GitHub:** [github.com/Msaneeh](https://github.com/Msaneeh)  
📧 **Email:** sanialiyumuhammad22@gmail.com

---

## 🚀 Tech Stack

This portfolio is built with modern frontend technologies:

- **Framework:** React 18+
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Routing:** React Router DOM
- **Icons:** React Icons

## ✨ Features

- **Fully Responsive:** Optimized for mobile, tablet, and desktop devices.
- **Project Showcase:** Displays selected projects and development work.
- **Live Project Previews:** Uses embedded iframes to showcase deployed projects.
- **Type-Safe Forms:** Contact form with custom validation using TypeScript and React state.
- **Smooth Navigation:** Seamless navigation between portfolio sections.
- **Mobile Navigation:** Off-canvas sidebar menu for mobile devices.
- **Technology Interests:** Dedicated section highlighting broader interests in technology and engineering.

## 🛠️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Msaneeh/sani.git
   ```

2. Navigate into the project directory:

   ```bash
   cd sani
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local development URL displayed in your terminal, usually:

   ```text
   http://localhost:5173
   ```

## 📬 Contact Form Setup

The contact form uses [Formspree](https://formspree.io/) to handle submissions.

To configure it:

1. Create an account on Formspree.
2. Create a new form and copy your form endpoint.
3. Open `src/components/Contact.tsx`.
4. Update the `FORM_ENDPOINT` variable:

   ```typescript
   const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
   ```

5. Submit a test message to verify that the form works.

Contact form submissions will be delivered to the email address configured in your Formspree account.

## 📁 Project Structure

```text
sani/
├── public/
│   ├── sani.jpg
│   └── Sani_Aliyu_Muhammad_Frontend_Dev.pdf
│
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   └── Contact.tsx
│   │
│   ├── data/
│   │   └── links.ts
│   │
│   ├── pages/
│   │   └── Landing.tsx
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

*Note: The structure above is representative. Your actual project may contain additional files and components.*

## 🌍 Deployment

This project is deployed on [Vercel](https://vercel.com/).

To build the project for production:

```bash
npm run build
```

The production-ready files will be generated in the `dist/` directory.

You can deploy the project by connecting your GitHub repository to Vercel for automatic deployments.

## 📌 Before Deployment

Make sure to:

- Verify your GitHub, LinkedIn, and email links in `src/data/links.ts`.
- Replace any placeholder dates in your experience section with accurate information.
- Configure your Formspree endpoint in `src/components/Contact.tsx`.
- Ensure your profile image and CV are available in the `public/` directory with the correct filenames.

## 📄 License

This project is intended to showcase my personal portfolio. Please contact me before reusing personal content, images, or branding.

---

**Designed and developed by Sani Aliyu Muhammad.**

Building meaningful digital experiences through software engineering.