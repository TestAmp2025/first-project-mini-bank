import { test } from '@playwright/test';
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { creds, urls } from '../test-data/credentials';


test('Login: 2 invalid attempts then valid login', async ({ page }) => {
  const landing = new LandingPage(page);
  const login = new LoginPage(page);

  await landing.goto(urls.home);
  await landing.clickLogin();
  await login.assertLoaded();

  await login.tryInvalidAttempts(creds.invalid);
  await login.login(creds.valid.email, creds.valid.password);
  console.log('✅ Screenshot saved successfully');
});