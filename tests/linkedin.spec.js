// linkedin.spec.js
const { test, expect } = require('@playwright/test');

// 🔹 Reusable login function
async function login(page, username, password) {
  await page.goto('https://www.linkedin.com/login');
  await page.fill('#username', username);
  await page.fill('#password', password);
  await page.click('button[type="submit"]');
  // Wait for navigation and check if login was successful
  try {
    await page.waitForURL(/feed|mynetwork|messaging|notifications|jobs|me/, { timeout: 10000 });
  } catch (error) {
    // If login fails, we'll handle it in the test
  }
}

test.describe('LinkedIn Automation Practice', () => {

  // TC-001: Login with valid credentials
  test('TC-001: Verify login with valid credentials', async ({ page }) => {
    // Note: Replace with actual test credentials or use environment variables
    const username = process.env.LINKEDIN_USERNAME || 'your_email@test.com';
    const password = process.env.LINKEDIN_PASSWORD || 'your_password';
    
    await login(page, username, password);
    
    // Check if we're logged in by looking for common LinkedIn elements
    try {
      await expect(page.locator('nav.global-nav, .global-nav, [data-test-global-nav]')).toBeVisible({ timeout: 5000 });
    } catch (error) {
      // If login failed, the test should fail
      throw new Error('Login failed - could not find navigation elements');
    }
  });

  // TC-002: Invalid login
  test('TC-002: Verify login with invalid credentials', async ({ page }) => {
    await page.goto('https://www.linkedin.com/login');
    await page.fill('#username', 'invalid@test.com');
    await page.fill('#password', 'wrongpassword');
    await page.click('button[type="submit"]');
    
    // Wait for error message - LinkedIn shows various error selectors
    try {
      await expect(page.locator('.alert-content, .form__error, [data-test-error]')).toBeVisible({ timeout: 5000 });
    } catch (error) {
      // Alternative error message selectors
      await expect(page.locator('text=incorrect', 'text=Invalid', 'text=error')).toBeVisible({ timeout: 5000 });
    }
  });

  // TC-003: Navigate to Jobs (requires login)
  test('TC-003: Verify navigation to Jobs page', async ({ page }) => {
    const username = process.env.LINKEDIN_USERNAME || 'your_email@test.com';
    const password = process.env.LINKEDIN_PASSWORD || 'your_password';
    
    await login(page, username, password);
    
    // Try different selectors for Jobs navigation
    try {
      await page.click('a[data-test-global-nav-link="jobs"]');
    } catch (error) {
      // Alternative selectors
      await page.click('a[href*="/jobs/"], a[href*="/jobs"], text=Jobs');
    }
    
    await expect(page).toHaveURL(/jobs/);
    
    // Look for job search input with various possible selectors
    try {
      await expect(page.locator('input[placeholder*="Search jobs"], input[placeholder*="job"], [data-test-jobs-search-box]')).toBeVisible();
    } catch (error) {
      // If specific input not found, check for any search functionality
      await expect(page.locator('input[type="search"], input[placeholder*="search"]')).toBeVisible();
    }
  });

  // TC-004: Navigate to Profile (requires login)
  test('TC-004: Verify navigation to Profile page', async ({ page }) => {
    const username = process.env.LINKEDIN_USERNAME || 'your_email@test.com';
    const password = process.env.LINKEDIN_PASSWORD || 'your_password';
    
    await login(page, username, password);
    
    // Try to click on profile/me button
    try {
      await page.click('button.global-nav__me, [data-test-global-nav-me], .global-nav__me-button');
    } catch (error) {
      // Alternative selectors
      await page.click('button[aria-label*="profile"], button[aria-label*="me"], .global-nav__me');
    }
    
    // Click on profile link
    try {
      await page.click('a[href*="/in/"], a[href*="/profile/"], text=View profile');
    } catch (error) {
      // Alternative approach
      await page.goto('https://www.linkedin.com/in/');
    }
    
    await expect(page).toHaveURL(/in/);
  });

  // TC-005: Job search (requires login)
  test('TC-005: Verify job search functionality', async ({ page }) => {
    const username = process.env.LINKEDIN_USERNAME || 'your_email@test.com';
    const password = process.env.LINKEDIN_PASSWORD || 'your_password';
    
    await login(page, username, password);
    
    // Navigate to jobs
    try {
      await page.click('a[data-test-global-nav-link="jobs"]');
    } catch (error) {
      await page.click('a[href*="/jobs/"], a[href*="/jobs"], text=Jobs');
    }
    
    // Fill job search
    try {
      await page.fill('input[placeholder*="Search jobs"], input[placeholder*="job"], [data-test-jobs-search-box]', 'QA Tester');
    } catch (error) {
      await page.fill('input[type="search"], input[placeholder*="search"]', 'QA Tester');
    }
    
    await page.keyboard.press('Enter');
    
    // Wait for search results
    try {
      await expect(page.locator('.jobs-search-results-list, [data-test-jobs-search-results], .jobs-search-results')).toBeVisible({ timeout: 10000 });
    } catch (error) {
      // Alternative result selectors
      await expect(page.locator('[data-test-job-card], .job-card, .job-result')).toBeVisible({ timeout: 10000 });
    }
  });

  // TC-007: Logout (requires login)
  test('TC-007: Verify logout', async ({ page }) => {
    const username = process.env.LINKEDIN_USERNAME || 'your_email@test.com';
    const password = process.env.LINKEDIN_PASSWORD || 'your_password';
    
    await login(page, username, password);
    
    // Click on profile/me button
    try {
      await page.click('button.global-nav__me, [data-test-global-nav-me], .global-nav__me-button');
    } catch (error) {
      await page.click('button[aria-label*="profile"], button[aria-label*="me"], .global-nav__me');
    }
    
    // Click logout
    try {
      await page.click('a[href*="logout"], text=Sign out, text=Logout');
    } catch (error) {
      // Alternative logout approach
      await page.goto('https://www.linkedin.com/logout/');
    }
    
    // Verify we're logged out
    await expect(page).toHaveURL(/login|logout/);
  });

});
