# Contributing to Powerboard.app

Thank you for your interest in contributing to Powerboard.app! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/powerboard.app.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Install dependencies: `npm install`
5. Make your changes
6. Test your changes: `npm start`
7. Commit your changes: `git commit -m 'Add some feature'`
8. Push to your branch: `git push origin feature/your-feature-name`
9. Open a Pull Request

## Code Style

- Use TypeScript for all new files
- Follow existing component patterns
- Use functional components with hooks
- Keep components small and focused
- Use StyleSheet for styling (no external UI libraries unless necessary)
- Follow the existing naming conventions

## Project Structure

- `src/components/` - Reusable UI components
- `src/screens/` - Screen components (pages)
- `src/types/` - TypeScript type definitions
- `App.tsx` - Main app entry point with navigation setup

## TypeScript

- All new files should be TypeScript (.tsx for components, .ts for utilities)
- Define types in `src/types/` when shared across components
- Use interfaces for props and data structures

## Testing

Before submitting a PR, please:
- Test on both iOS and Android (or at least one)
- Verify the app runs without errors
- Check that navigation works correctly
- Ensure styling looks correct on different screen sizes

## Commit Messages

Use clear, descriptive commit messages:
- `feat: Add player search functionality`
- `fix: Fix spacing issue in filter chips`
- `style: Update typography to match design system`
- `refactor: Clean up component structure`

## Pull Request Process

1. Update the README.md if needed
2. Ensure your code follows the existing style
3. Test thoroughly
4. Create a clear PR description explaining your changes
5. Wait for review and address any feedback

## Questions?

Feel free to open an issue for questions or discussions about features.

