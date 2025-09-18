# Contributing to User Profiles Dashboard

Thank you for your interest in contributing to the User Profiles Dashboard! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- npm 9 or higher
- Git
- A code editor (VS Code recommended)

### Development Setup

1. **Fork the repository**
   ```bash
   # Fork the repo on GitHub, then clone your fork
   git clone https://github.com/yourusername/user-profiles-dashboard.git
   cd user-profiles-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Create a new branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 📋 Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow the existing code style and patterns
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Component Guidelines
- Use functional components with hooks
- Implement proper TypeScript interfaces
- Add PropTypes or TypeScript types
- Follow the existing component structure
- Use Ant Design components when possible

### Git Commit Messages
Use clear, descriptive commit messages:

```
feat: add user search functionality
fix: resolve avatar loading issue
docs: update README with new features
style: improve button hover effects
refactor: optimize user data fetching
test: add unit tests for UserCard component
```

## 🐛 Reporting Issues

### Before Creating an Issue
1. Check if the issue already exists
2. Try to reproduce the issue
3. Check the latest version

### Issue Template
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g. Windows, macOS, Linux]
- Browser: [e.g. Chrome, Firefox, Safari]
- Version: [e.g. 22]

**Additional context**
Add any other context about the problem here.
```

## 🔧 Making Changes

### Feature Development
1. **Plan your feature**
   - Create an issue describing the feature
   - Discuss the implementation approach
   - Get feedback from maintainers

2. **Implement the feature**
   - Follow the existing code patterns
   - Add proper error handling
   - Include loading states
   - Test thoroughly

3. **Test your changes**
   ```bash
   npm run lint
   npm run type-check
   npm run build
   ```

### Bug Fixes
1. **Identify the root cause**
2. **Write a minimal fix**
3. **Test the fix thoroughly**
4. **Update tests if needed**

## 📝 Pull Request Process

### Before Submitting
- [ ] Code follows the project's style guidelines
- [ ] Self-review of your code
- [ ] Code is properly commented
- [ ] Corresponding changes to documentation
- [ ] Tests pass locally
- [ ] No linting errors

### PR Template
```markdown
## Description
Brief description of changes.

## Type of Change
- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## Testing
- [ ] Tested locally
- [ ] Added/updated tests
- [ ] All tests pass

## Screenshots (if applicable)
Add screenshots to help explain your changes.

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review
- [ ] I have commented my code
- [ ] I have made corresponding changes to documentation
- [ ] My changes generate no new warnings
```

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests
- Write tests for new features
- Update tests for bug fixes
- Aim for good test coverage
- Use descriptive test names

## 📚 Documentation

### Code Documentation
- Add JSDoc comments for functions
- Document complex algorithms
- Update README for new features
- Keep CHANGELOG.md updated

### API Documentation
- Document new API endpoints
- Include request/response examples
- Document error cases

## 🎨 UI/UX Guidelines

### Design Principles
- Follow Material Design principles
- Maintain consistency with existing UI
- Ensure accessibility compliance
- Test on different screen sizes

### Component Guidelines
- Use Ant Design components
- Implement proper loading states
- Add error handling
- Ensure responsive design

## 🚀 Release Process

### Version Numbering
We follow [Semantic Versioning](https://semver.org/):
- **MAJOR**: Breaking changes
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes (backward compatible)

### Release Checklist
- [ ] Update version in package.json
- [ ] Update CHANGELOG.md
- [ ] Create release notes
- [ ] Tag the release
- [ ] Deploy to production

## 💬 Community Guidelines

### Communication
- Be respectful and inclusive
- Use clear, constructive language
- Help others learn and grow
- Follow the code of conduct

### Getting Help
- Check existing issues and discussions
- Ask questions in GitHub Discussions
- Join our community chat (if available)
- Read the documentation thoroughly

## 📞 Contact

- **Maintainer**: Your Name
- **Email**: your.email@example.com
- **GitHub**: [@yourusername](https://github.com/yourusername)

## 🙏 Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- Project documentation

Thank you for contributing to the User Profiles Dashboard! 🎉
