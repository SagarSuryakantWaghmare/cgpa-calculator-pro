# 🎓 CGPA Calculator

A beautiful, modern, and easy-to-use CGPA calculator built with **Next.js**, **TailwindCSS**, and **shadcn/ui**. Calculate your Cumulative Grade Point Average instantly with a clean and intuitive interface.

![CGPA Calculator](./screenshots/screenshot1.png)

## ✨ Features

- 📊 **Dynamic Semester Management** - Add or remove semesters as needed
- 🧮 **Accurate CGPA Calculation** - Uses the weighted average formula: `CGPA = Σ(SGPA × Credits) / Σ(Credits)`
- ✅ **Input Validation** - Real-time validation with helpful error messages
  - SGPA must be between 1.0 and 10.0
  - Credits must be greater than 0
- 💾 **Auto-Save** - Your data is automatically saved in localStorage
- 🎉 **Celebration Animation** - Confetti animation when you calculate your CGPA
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- 🎨 **Beautiful UI** - Clean orange and cream color scheme with smooth animations
- ℹ️ **Help Modal** - Step-by-step guide on how to use the calculator
- 🌐 **Share Website** - Easy sharing and GitHub star button in footer

## 📸 Screenshots

### Main Calculator
![Main Interface](./screenshots/HomePage.png)

### How to Use Guide
![Info Modal](./screenshots/InfoModal.png)

### Result Display
![Result Modal](./screenshots/ResultCard.png)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

1. Clone the repository
```bash
git clone https://github.com/SagarSuryakantWaghmare/cgpa-calculator-pro.git
cd cgpa-calculator-pro
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 How to Use

1. **Enter SGPA** - Input your Semester Grade Point Average (1-10) for each semester
2. **Enter Credits** - Input the total credits for that semester
3. **Add More Semesters** - Click the "Add Semester" button to add more rows
4. **Calculate** - Click "Calculate CGPA" to see your result with a celebration!
5. **Clear All** - Reset the calculator to start fresh

### Formula Used

```
CGPA = Σ(SGPA × Credits) / Σ(Credits)
```

Where:
- SGPA = Semester Grade Point Average
- Credits = Credit hours for that semester
- Σ = Sum of all semesters

## 🛠️ Built With

- **[Next.js 15](https://nextjs.org/)** - React framework
- **[TailwindCSS 4](https://tailwindcss.com/)** - Utility-first CSS
- **[shadcn/ui](https://ui.shadcn.com/)** - Beautiful UI components
- **[Lucide Icons](https://lucide.dev/)** - Modern icon library
- **[React Confetti](https://www.npmjs.com/package/react-confetti)** - Celebration animations
- **TypeScript** - Type safety

## 📁 Project Structure

```
cgpa-calculator-pro/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── cgpa-calculator.tsx # Main calculator component
│   ├── semester-row.tsx    # Individual semester input
│   ├── result-modal.tsx    # Result display modal
│   ├── info-modal.tsx      # Help/instructions modal
│   ├── navbar.tsx          # Top navigation
│   └── ui/                 # shadcn/ui components
├── public/
│   └── graduation-cap.svg  # Logo icon
└── screenshots/            # App screenshots
```

## 🎨 Color Palette

- **Primary (Orange)**: `#FF6B35`
- **Background (Cream)**: `#F5E7C6`
- **Text (Dark Gray)**: `#2B2B2B`
- **White**: `#FFFFFF`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request


## 👨‍💻 Author

**Sagar Suryakant Waghmare**

- GitHub: [@SagarSuryakantWaghmare](https://github.com/SagarSuryakantWaghmare)
- Repository: [cgpa-calculator-pro](https://github.com/SagarSuryakantWaghmare/cgpa-calculator-pro)

## ⭐ Show Your Support

If you found this project helpful, please give it a ⭐ on GitHub!

---

<p align="center">Made with ❤️ for students everywhere</p>
