// Frontend Developer Roadmap Data Structure
// Based on roadmap.sh/frontend

export const frontendRoadmapData = {
  primaryCareerPaths: [
    {
      career: "Frontend Developer",
      matchScore: 1.0,
      subFields: [
        {
          name: "Internet Fundamentals",
          description: "Understanding how the web works",
          requiredSkills: {
            technical: [
              {
                skill: "HTTP/HTTPS",
                proficiencyLevel: "Fundamental",
                technologies: ["HTTP Methods", "Status Codes", "Headers"]
              },
              {
                skill: "DNS",
                proficiencyLevel: "Fundamental",
                technologies: ["Domain Names", "DNS Resolution", "Name Servers"]
              },
              {
                skill: "Hosting",
                proficiencyLevel: "Fundamental",
                technologies: ["Web Hosting", "CDN", "Server Types"]
              },
              {
                skill: "Browsers",
                proficiencyLevel: "Fundamental",
                technologies: ["Rendering Engines", "Developer Tools", "Browser APIs"]
              }
            ],
            softSkills: []
          }
        },
        {
          name: "HTML",
          description: "Markup language for web pages",
          requiredSkills: {
            technical: [
              {
                skill: "Semantic HTML",
                proficiencyLevel: "Intermediate",
                technologies: ["HTML5", "Accessibility", "SEO Basics"]
              },
              {
                skill: "Forms & Validation",
                proficiencyLevel: "Intermediate",
                technologies: ["Form Elements", "Input Types", "Client-side Validation"]
              }
            ],
            softSkills: []
          }
        },
        {
          name: "CSS",
          description: "Styling web pages",
          requiredSkills: {
            technical: [
              {
                skill: "CSS Fundamentals",
                proficiencyLevel: "Intermediate",
                technologies: ["Selectors", "Box Model", "Flexbox", "Grid"]
              },
              {
                skill: "Responsive Design",
                proficiencyLevel: "Intermediate",
                technologies: ["Media Queries", "Mobile-first", "CSS Units"]
              },
              {
                skill: "CSS Frameworks",
                proficiencyLevel: "Intermediate",
                technologies: ["Tailwind CSS", "Bootstrap", "CSS-in-JS"]
              }
            ],
            softSkills: []
          }
        },
        {
          name: "JavaScript",
          description: "Programming language for web interactivity",
          requiredSkills: {
            technical: [
              {
                skill: "ES6+ Features",
                proficiencyLevel: "Advanced",
                technologies: ["Arrow Functions", "Promises", "Async/Await", "Modules"]
              },
              {
                skill: "DOM Manipulation",
                proficiencyLevel: "Intermediate",
                technologies: ["DOM API", "Event Handling", "Dynamic Content"]
              },
              {
                skill: "TypeScript",
                proficiencyLevel: "Intermediate",
                technologies: ["Type Annotations", "Interfaces", "Generics"]
              }
            ],
            softSkills: []
          }
        },
        {
          name: "Version Control",
          description: "Managing code changes",
          requiredSkills: {
            technical: [
              {
                skill: "Git",
                proficiencyLevel: "Intermediate",
                technologies: ["GitHub", "GitLab", "Branching", "Merging"]
              }
            ],
            softSkills: []
          }
        },
        {
          name: "Package Management",
          description: "Managing project dependencies",
          requiredSkills: {
            technical: [
              {
                skill: "npm",
                proficiencyLevel: "Intermediate",
                technologies: ["package.json", "npm scripts", "npm registry"]
              },
              {
                skill: "Yarn & pnpm",
                proficiencyLevel: "Basic",
                technologies: ["Yarn", "pnpm", "Workspace Management"]
              }
            ],
            softSkills: []
          }
        },
        {
          name: "JavaScript Frameworks",
          description: "Modern frontend frameworks",
          requiredSkills: {
            technical: [
              {
                skill: "React",
                proficiencyLevel: "Advanced",
                technologies: ["Components", "Hooks", "State Management", "Next.js"]
              },
              {
                skill: "Vue.js",
                proficiencyLevel: "Intermediate",
                technologies: ["Vue 3", "Composition API", "Nuxt.js"]
              },
              {
                skill: "Angular",
                proficiencyLevel: "Intermediate",
                technologies: ["Angular CLI", "RxJS", "NgRx"]
              },
              {
                skill: "Svelte",
                proficiencyLevel: "Basic",
                technologies: ["Svelte", "SvelteKit"]
              }
            ],
            softSkills: []
          }
        },
        {
          name: "Build Tools",
          description: "Tools for development workflow",
          requiredSkills: {
            technical: [
              {
                skill: "Module Bundlers",
                proficiencyLevel: "Intermediate",
                technologies: ["Vite", "Webpack", "Rollup", "esbuild"]
              },
              {
                skill: "Linters & Formatters",
                proficiencyLevel: "Intermediate",
                technologies: ["ESLint", "Prettier", "Stylelint"]
              }
            ],
            softSkills: []
          }
        },
        {
          name: "Testing",
          description: "Ensuring code quality",
          requiredSkills: {
            technical: [
              {
                skill: "Unit Testing",
                proficiencyLevel: "Intermediate",
                technologies: ["Jest", "Vitest", "Testing Library"]
              },
              {
                skill: "E2E Testing",
                proficiencyLevel: "Intermediate",
                technologies: ["Cypress", "Playwright", "Puppeteer"]
              }
            ],
            softSkills: []
          }
        },
        {
          name: "Web Security",
          description: "Securing web applications",
          requiredSkills: {
            technical: [
              {
                skill: "HTTPS & SSL",
                proficiencyLevel: "Intermediate",
                technologies: ["SSL Certificates", "Mixed Content", "HSTS"]
              },
              {
                skill: "Security Headers",
                proficiencyLevel: "Intermediate",
                technologies: ["CORS", "CSP", "OWASP Top 10"]
              }
            ],
            softSkills: []
          }
        },
        {
          name: "Advanced Concepts",
          description: "Modern web development patterns",
          requiredSkills: {
            technical: [
              {
                skill: "Web Components",
                proficiencyLevel: "Basic",
                technologies: ["Custom Elements", "Shadow DOM", "HTML Templates"]
              },
              {
                skill: "Progressive Web Apps",
                proficiencyLevel: "Intermediate",
                technologies: ["Service Workers", "Web App Manifest", "Offline Support"]
              },
              {
                skill: "Server-Side Rendering",
                proficiencyLevel: "Intermediate",
                technologies: ["SSR", "SSG", "Next.js", "Nuxt.js", "SvelteKit"]
              },
              {
                skill: "GraphQL",
                proficiencyLevel: "Basic",
                technologies: ["GraphQL Queries", "Apollo Client", "Relay"]
              }
            ],
            softSkills: []
          }
        },
        {
          name: "Mobile & Desktop Apps",
          description: "Cross-platform development",
          requiredSkills: {
            technical: [
              {
                skill: "Mobile Apps",
                proficiencyLevel: "Basic",
                technologies: ["React Native", "Flutter", "Ionic", "Capacitor"]
              },
              {
                skill: "Desktop Apps",
                proficiencyLevel: "Basic",
                technologies: ["Electron", "Tauri", "Flutter Desktop"]
              }
            ],
            softSkills: []
          }
        }
      ]
    }
  ]
};