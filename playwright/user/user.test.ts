import { expect, test } from '@playwright/test';

test.describe('User', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('');
  });

  test('should display all users in the list', async ({ page }) => {
    // Check that the users list is visible
    const usersList = page.locator('#users');
    await expect(usersList).toBeVisible();

    // Verify all 6 users are rendered
    const userItems = page.locator('#users li');
    await expect(userItems).toHaveCount(6);
  });

  test('should display user card with image and name', async ({ page }) => {
    // Locate the first user
    const firstUser = page.locator('#users li').first();
    const userButton = firstUser.locator('app-user app-card button');

    // Check that the button is visible
    await expect(userButton).toBeVisible();

    // Check that the image is present with correct src
    const userImage = userButton.locator('img');
    await expect(userImage).toBeVisible();
    await expect(userImage).toHaveAttribute('src', /assets\/users\/user-1\.jpg/);
    await expect(userImage).toHaveAttribute('alt', 'Jasmine Washington');

    // Check that the user name is displayed
    const userName = userButton.locator('span');
    await expect(userName).toBeVisible();
    await expect(userName).toHaveText('Jasmine Washington');
  });

  test('should select user on click and add active class', async ({ page }) => {
    // Locate the first user button
    const firstUserButton = page.locator('#users li').first().locator('app-user app-card button');

    // Initially, the button should not have the active class
    await expect(firstUserButton).not.toHaveClass(/active/);

    // Click on the user
    await firstUserButton.click();

    // After clicking, the button should have the active class
    await expect(firstUserButton).toHaveClass(/active/);

    // Verify that tasks section appears for the selected user
    const tasksSection = page.locator('app-tasks');
    await expect(tasksSection).toBeVisible();
  });

  test('should switch between users', async ({ page }) => {
    // Click on the first user
    const firstUserButton = page.locator('#users li').first().locator('app-user app-card button');
    await firstUserButton.click();
    await expect(firstUserButton).toHaveClass(/active/);

    // Click on the second user
    const secondUserButton = page.locator('#users li').nth(1).locator('app-user app-card button');
    await secondUserButton.click();

    // Second user should now be active
    await expect(secondUserButton).toHaveClass(/active/);

    // First user should no longer be active
    await expect(firstUserButton).not.toHaveClass(/active/);
  });

  test('should display fallback message when no user is selected', async ({ page }) => {
    // Initially, no user is selected
    const fallbackMessage = page.locator('#fallback');
    await expect(fallbackMessage).toBeVisible();
    await expect(fallbackMessage).toHaveText('Select a user to see their tasks');

    // After selecting a user, fallback should not be visible
    const firstUserButton = page.locator('#users li').first().locator('app-user app-card button');
    await firstUserButton.click();
    await expect(fallbackMessage).not.toBeVisible();
  });

  test('should verify all user names are displayed correctly', async ({ page }) => {
    const expectedUsers = [
      'Jasmine Washington',
      'Emily Thompson',
      'Marcus Johnson',
      'David Miller',
      'Priya Patel',
      'Arjun Singh'
    ];

    for (let i = 0; i < expectedUsers.length; i++) {
      const userName = page.locator('#users li').nth(i).locator('app-user app-card button span');
      await expect(userName).toHaveText(expectedUsers[i]);
    }
  });

  test('should verify all user images are loaded correctly', async ({ page }) => {
    for (let i = 1; i <= 6; i++) {
      const userImage = page.locator('#users li').nth(i - 1).locator('app-user app-card button img');
      await expect(userImage).toHaveAttribute('src', new RegExp(`user-${i}\\.jpg`));
    }
  });
})
