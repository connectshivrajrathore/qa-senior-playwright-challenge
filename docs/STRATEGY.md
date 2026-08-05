# Test Strategy

## Objective

Validate the core hotel booking workflow through a combination of UI automation, API validation, and AI-assisted test design.

## Test Layers

- UI Tests
- API Tests
- Manual / Exploratory Testing
- AI-assisted Test Design

## Framework Architecture

- Playwright
- TypeScript
- Page Object Model

## Page Object Model

Explain why it was chosen.

## Fixtures

Current project uses Playwright's built-in fixtures.
Future enhancement: custom fixtures for authentication and test data.

## Tagging Strategy

Examples:
- @ui
- @api
- @smoke
- @regression

(Currently not implemented due to assignment scope.)

## Test Priorities

P1:
- Room navigation
- Booking summary
- Room API

P2:
- Contact form
- Booking validation
- Cross-browser testing

## CI/CD

Recommended:
- GitHub Actions
- Run on every Pull Request
- Publish HTML report
- Fail build on test failures

## Future Improvements

- Data-driven testing
- Accessibility testing
- API client abstraction
- Cross-browser execution
- Visual regression
- Allure reporting