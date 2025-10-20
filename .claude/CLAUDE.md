# AI Code Assistant with Claude API

## Project Overview
An AI-powered code assistant that uses Claude API to provide intelligent code suggestions, explanations, and refactoring help.

## Tech Stack
- **Runtime**: Node.js 20+
- **Language**: TypeScript
- **API**: Anthropic Claude API
- **Package Manager**: npm
- **Testing**: Jest
- **Linting**: ESLint + Prettier

## Project Structure
```
ai-code-assistant/
├── src/
│   ├── index.ts           # Main entry point
│   ├── cli.ts             # CLI interface
│   ├── api/
│   │   ├── claude.ts      # Claude API client
│   │   └── stream.ts      # Streaming handler
│   ├── prompts/
│   │   └── templates.ts   # Prompt templates
│   └── utils/
│       ├── config.ts      # Configuration
│       └── logger.ts      # Logging utilities
├── .claude/               # Claude Code configuration
├── tests/                 # Test files
└── package.json
```

## Key Commands
- `npm install` - Install dependencies
- `npm run dev` - Run in development mode
- `npm run build` - Build TypeScript
- `npm start` - Run production build
- `npm test` - Run tests
- `npm run lint` - Lint code

## Code Style & Conventions
- Use TypeScript strict mode
- Async/await over promises
- Functional programming patterns preferred
- Export types and interfaces
- Use descriptive variable names
- Add JSDoc comments for public APIs

## Environment Variables
```env
ANTHROPIC_API_KEY=your_api_key
LOG_LEVEL=info
MAX_TOKENS=4096
MODEL=claude-sonnet-4-5-20250929
```

## Development Guidelines
- Always handle API errors gracefully
- Implement retry logic with exponential backoff
- Log API usage and costs
- Validate inputs before API calls
- Use streaming for better UX
- Keep prompts clear and specific

## Repository Etiquette
- **Branch naming**: `feature/description`, `fix/description`
- **Commit format**: `type(scope): description`
  - Types: feat, fix, docs, refactor, test, chore
- **PR requirements**: Tests passing, no lint errors
