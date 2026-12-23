import { expect, test } from '@playwright/test';

// Smoke test: protects the page title and visible main heading from disappearing.
test('home page loads with a real title and main heading', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(
    'Darryl Andrews | Maintenance, Supply & Logistics',
  );
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: /Equipment ready\..*Missions moving\./,
    }),
  ).toBeVisible();
});

// Navigation test: protects every desktop and phone-menu link from pointing to the wrong section.
test('every navigation link opens its matching section', async ({
  page,
}, testInfo) => {
  const destinations = [
    {
      link: 'About',
      hash: 'about',
      heading: 'Built on experience. Driven by readiness.',
    },
    {
      link: 'Capabilities',
      hash: 'capabilities',
      heading: 'Keep every part of the operation in motion.',
    },
    {
      link: 'Experience',
      hash: 'experience',
      heading: 'A career shaped by service and skill.',
    },
    {
      link: 'Credentials',
      hash: 'credentials',
      heading: 'Always learning. Proud to serve.',
    },
    {
      link: 'Get in touch',
      hash: 'contact',
      heading: 'Ready to keep the mission moving?',
    },
  ];

  await page.goto('/');
  const navigation = page.getByRole('navigation', { name: 'Main navigation' });

  for (const destination of destinations) {
    if (testInfo.project.name === 'mobile') {
      await page.getByRole('button', { name: 'Open navigation' }).click();
      await expect(
        page.getByRole('button', { name: 'Close navigation' }),
      ).toHaveAttribute('aria-expanded', 'true');
    }

    await navigation
      .getByRole('link', { name: destination.link, exact: true })
      .click();
    await expect(page).toHaveURL(new RegExp(`#${destination.hash}$`));
    await expect(
      page.getByRole('heading', { name: destination.heading }),
    ).toBeInViewport();

    if (testInfo.project.name === 'mobile') {
      await expect(
        page.getByRole('button', { name: 'Open navigation' }),
      ).toHaveAttribute('aria-expanded', 'false');
    }
  }
});

// Link test: protects the homepage calls to action from linking to missing sections.
test('homepage section links open their matching sections', async ({
  page,
}) => {
  const destinations = [
    {
      link: 'Explore my experience',
      hash: 'experience',
      heading: 'A career shaped by service and skill.',
    },
    {
      link: 'Get in touch',
      hash: 'contact',
      heading: 'Ready to keep the mission moving?',
    },
    {
      link: 'Scroll to explore',
      hash: 'about',
      heading: 'Built on experience. Driven by readiness.',
    },
    {
      link: 'Discuss an opportunity',
      hash: 'contact',
      heading: 'Ready to keep the mission moving?',
    },
  ];

  for (const destination of destinations) {
    await page.goto('/');
    await page
      .getByRole('main')
      .getByRole('link', { name: destination.link })
      .click();

    await expect(page).toHaveURL(new RegExp(`#${destination.hash}$`));
    await expect(
      page.getByRole('heading', { name: destination.heading }),
    ).toBeInViewport();
  }
});

// File test: protects visitors from a missing resume link or a link that returns an error instead of a PDF.
test('resume link returns a real PDF file', async ({ page }) => {
  await page.goto('/');

  const resumeLink = page.getByRole('link', { name: /resum[eé]/i });
  await expect(resumeLink).toHaveCount(1);

  const href = await resumeLink.getAttribute('href');
  if (!href) {
    throw new Error('The resume link must have a destination.');
  }

  const response = await page.request.get(new URL(href, page.url()).toString());
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('application/pdf');
});

// Responsive test: protects phone users from needing to scroll horizontally.
test('phone page does not scroll sideways', async ({ page }, testInfo) => {
  test.skip(
    testInfo.project.name !== 'mobile',
    'This check is for the phone layout.',
  );

  await page.goto('/');
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    )
    .toBe(true);
});

// Browser-error test: protects visitors from uncaught exceptions and console errors on page load.
test('home page has no browser console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text());
    }
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: /Equipment ready\..*Missions moving\./,
    }),
  ).toBeVisible();

  expect(errors).toEqual([]);
});

// Keyboard test: protects keyboard users' access to navigation and phone-menu activation with Enter.
test('keyboard can reach navigation and open the phone menu', async ({
  page,
}, testInfo) => {
  await page.goto('/');

  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Darryl Andrews home' }),
  ).toBeFocused();
  await page.keyboard.press('Tab');

  if (testInfo.project.name === 'mobile') {
    const menuButton = page.getByRole('button', { name: 'Open navigation' });
    await expect(menuButton).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(
      page.getByRole('button', { name: 'Close navigation' }),
    ).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
  }

  await expect(
    page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', {
        name: 'About',
      }),
  ).toBeFocused();
});
