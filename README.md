# Kitchen Genius 🍳

A smart recipe management application built with modern web technologies to help you discover, organize, and share your favorite recipes.

## ✨ Features

- **Recipe Discovery**: Browse and search through a curated collection of recipes
- **Smart Organization**: Categorize and tag recipes for easy retrieval
- **Meal Planning**: Plan your meals with an intuitive calendar interface
- **Ingredient Management**: Keep track of pantry items and shopping lists
- **User Profiles**: Personalized recipe recommendations and preferences
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: TanStack Query for server state
- **Routing**: React Router DOM
- **Forms**: React Hook Form with Zod validation
- **Backend**: Supabase for authentication and database
- **Testing**: Vitest with Playwright for E2E testing

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm, yarn, or bun
- Supabase account (for backend services)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/kitchen-genius.git
cd kitchen-genius
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
bun install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

4. Configure your Supabase settings in the `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Development

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
bun dev
```

Open [http://localhost:5173](http://localhost:5173) to view the application in your browser.

## 📱 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode

## 🧪 Testing

The project includes comprehensive testing setup:

- **Unit Tests**: Vitest for component and utility testing
- **E2E Tests**: Playwright for end-to-end testing
- **Linting**: ESLint with React and TypeScript rules

Run all tests:

```bash
npm run test
npm run test:e2e
```

## 📁 Project Structure

```
kitchen-genius/
├── public/                 # Static assets
├── src/
│   ├── components/        # Reusable UI components
│   ├── pages/            # Page components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── types/            # TypeScript type definitions
│   └── styles/           # Global styles
├── supabase/             # Database schema and functions
└── tests/                # Test files
```

## 🎨 UI Components

This project uses [shadcn/ui](https://ui.shadcn.com/) components, which provide:

- Beautiful and accessible UI components
- Built with Radix UI primitives
- Styled with Tailwind CSS
- Fully customizable

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) for the UI framework
- [Supabase](https://supabase.com/) for the backend services
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [shadcn/ui](https://ui.shadcn.com/) for UI components

## 📞 Support

If you have any questions or need support, please:

- Open an issue on GitHub
- Contact the development team
- Check the documentation

---

Built with ❤️ by the Kitchen Genius Team
