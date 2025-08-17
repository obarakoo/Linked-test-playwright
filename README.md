# Playwright JavaScript Project

This is a Playwright testing project set up with JavaScript.

## Installation

The project is already set up with Playwright and browser binaries installed.

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests with browser visible (headed mode)
```bash
npm run test:headed
```

### Run tests with Playwright UI
```bash
npm run test:ui
```

### Run tests in debug mode
```bash
npm run test:debug
```

### View test report
```bash
npm run report
```

## Project Structure

- `playwright.config.js` - Playwright configuration
- `tests/` - Test files directory
- `tests/example.spec.js` - Basic Playwright examples
- `tests/linkedin.spec.js` - LinkedIn automation tests
- `env.template` - Environment variables template

## Writing Tests

Tests are written in JavaScript using the Playwright test framework. Each test file should have a `.spec.js` extension.

Example test structure:
```javascript
const { test, expect } = require('@playwright/test');

test('test name', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

### LinkedIn Tests
The project includes LinkedIn automation tests in `tests/linkedin.spec.js`. To use these tests:

1. Copy `env.template` to `.env`
2. Add your LinkedIn credentials to the `.env` file
3. Run: `npm test tests/linkedin.spec.js`

**Note:** LinkedIn tests require valid credentials and may be affected by rate limiting or security measures.

## Browser Support

The project is configured to run tests on:
- Chromium
- Firefox  
- WebKit (Safari)

## More Information

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Test API](https://playwright.dev/docs/api/class-test)
- [Playwright Assertions](https://playwright.dev/docs/test-assertions)
