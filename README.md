# Horizon - Course Management Platform

A modern, AI-powered course management platform built with Next.js, Firebase, and Google Generative AI. Horizon allows users to create, fork, and collaborate on educational courses with seamless merge requests and AI-assisted content generation.

## 🚀 Features

- **Course Creation & Management**: Create and manage courses with chapters and content
- **AI-Powered Content Generation**: Generate course content and chapters using Google Generative AI
- **Fork & Merge System**: Fork courses, make changes, and submit merge requests
- **Real-time Collaboration**: Collaborative editing with merge request reviews
- **User Authentication**: Secure authentication via Firebase
- **Responsive Design**: Modern UI built with Tailwind CSS and HeroUI
- **Markdown Support**: Rich text editing with markdown support and syntax highlighting
- **Search Functionality**: Search through available courses
- **Career Path Recommendations**: AI-generated career path suggestions

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **HeroUI** - Modern React components
- **Framer Motion** - Animation library
- **Redux Toolkit** - State management
- **React Hot Toast** - Notification system

### Backend & Database
- **Firebase** - Backend-as-a-Service
  - Authentication
  - Firestore Database
  - Cloud Storage

### AI & Content
- **Google Generative AI** - Content generation and AI assistance
- **UIW React MD Editor** - Markdown editor
- **Highlight.js** - Code syntax highlighting
- **KaTeX** - Mathematical notation rendering

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Turbopack** - Fast bundler

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase project with Firestore enabled
- Google AI API key

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Major-Project-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `envexample.txt` to `.env.local`
   - Fill in your Firebase configuration and Google AI API key

4. **Firebase Configuration**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Firestore Database
   - Enable Authentication
   - Add your Firebase config to `.env.local`

5. **Google AI Setup**
   - Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Add it to `.env.local`

## 🚀 Running the Application

### Development
```bash
npm run dev
```
The application will be available at `http://localhost:3000`

### Production Build
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## 📁 Project Structure

```
Major-Project-main/
├── public/                 # Static assets
│   ├── favicon_io/        # Favicon files
│   └── *.svg/png/jpg      # Images and icons
├── src/
│   ├── app/               # Next.js app directory
│   │   ├── components/    # Reusable components
│   │   │   ├── ui/       # UI components
│   │   │   └── *.jsx     # Feature components
│   │   ├── course/       # Course-related pages
│   │   ├── merge-preview/ # Merge request preview
│   │   └── *.jsx/js      # Main pages and layouts
│   ├── constants/        # Application constants
│   ├── firebase/         # Firebase utilities
│   │   ├── assessment/   # Assessment operations
│   │   ├── courses/      # Course operations
│   │   ├── enrollcourse/ # Enrollment operations
│   │   ├── fork/         # Fork operations
│   │   ├── merge/        # Merge operations
│   │   └── recommendations/ # Recommendation operations
│   ├── models/           # AI model utilities
│   └── store/            # Redux store and slices
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.mjs
└── README.md
```

## 🔑 Key Components

### Core Features
- **CoursesGridView**: Displays available courses with search functionality
- **CreateCourse**: AI-powered course creation interface
- **ForkedCourse**: Fork management and editing
- **MergeRequest**: Merge request creation and management
- **MdChapterContent**: Markdown content editor with preview

### UI Components
- **Header**: Navigation and user menu
- **CourseCard**: Course display card
- **PopupChatbot**: AI assistant chat interface
- **UserDropdown**: User account management

### Firebase Operations
- **courses/**: CRUD operations for courses
- **fork/**: Fork creation, updates, and publishing
- **merge/**: Merge request handling
- **assessment/**: Course assessments and evaluations

## 🤖 AI Features

- **Course Generation**: Create complete courses with AI assistance
- **Chapter Content**: Generate detailed chapter content
- **Career Paths**: AI-powered career recommendations
- **Content Regeneration**: Improve existing content with AI
- **Merge Summaries**: Generate summaries for merge requests

## 🔐 Authentication

The application uses Firebase Authentication for user management. Supported authentication methods:
- Email/Password
- Google Sign-in (configurable)
- Other Firebase auth providers

## 📱 Responsive Design

Built with mobile-first approach using Tailwind CSS. Fully responsive across:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push

### Other Platforms
- Netlify
- Railway
- Self-hosted with Node.js server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.


## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Firebase for backend services
- Google AI for generative AI capabilities
- HeroUI for beautiful components
- All contributors and open-source projects used

---

**Note**: This is a major project developed as part of academic coursework. For production use, additional security measures and optimizations may be required.
