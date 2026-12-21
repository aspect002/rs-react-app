import { expect, test, type Page } from '@playwright/test';

const page1Payload = {
  info: { count: 2, pages: 2, next: 'https://rickandmortyapi.com', prev: null },
  results: [
    {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      origin: { name: 'Earth (C-137)' },
      location: { name: 'Citadel of Ricks' },
      image: 'https://rickandmortyapi.com',
    },
  ],
};

const page2Payload = {
  info: { count: 2, pages: 2, next: null, prev: 'https://rickandmortyapi.com' },
  results: [
    {
      id: 2,
      name: 'Morty Smith',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      origin: { name: 'unknown' },
      location: { name: 'Citadel of Ricks' },
      image: 'https://rickandmortyapi.com',
    },
  ],
};

const mockCharacterApi = async (page: Page) => {
  await page.route(/rickandmortyapi\.com\/api\/character/u, async (route) => {
    const url = route.request().url();
    if (url.endsWith('/character/2')) {
      await route.fulfill({ json: page2Payload.results[0] });
      return;
    }
    const payload =
      url.includes('page=2') || url.includes('name=Morty') ? page2Payload : page1Payload;
    await route.fulfill({ json: payload });
  });
};

test('redirects to catalog, paginates, and searches with URL sync', async ({ page }) => {
  await mockCharacterApi(page);
  await page.goto('/');

  await expect(page).toHaveURL(/\/characters\?page=1/u);
  await expect(page.getByText('Rick Sanchez')).toBeVisible();

  await page.getByRole('button', { name: /next/iu }).click();
  await expect(page).toHaveURL(/\/characters\?page=2/u);
  await expect(page.getByText('Morty Smith')).toBeVisible();

  await page.getByPlaceholder(/search characters/iu).fill('Morty');
  await page.getByRole('button', { name: /search/iu }).click();
  await expect(page).toHaveURL(/\/characters\?page=1&search=Morty/u);
});

test('opens and closes character detail panel preserving query params', async ({ page }) => {
  await mockCharacterApi(page);
  await page.goto('/characters?page=1&search=Morty');

  await page.getByRole('link', { name: /morty smith/iu }).click();
  await expect(page).toHaveURL(/\/characters\/2\?page=1&search=Morty/u);
  await expect(page.getByText(/location: citadel of ricks/iu)).toBeVisible();

  await page.getByRole('link', { name: /close/iu }).click();
  await expect(page).toHaveURL(/\/characters\?page=1&search=Morty/u);
  await expect(page.getByText(/location: citadel of ricks/iu)).toBeHidden();
});

test('navigates to About and renders 404 page on unknown route', async ({ page }) => {
  await mockCharacterApi(page);
  await page.goto('/characters?page=1');

  await page.getByRole('link', { name: /about/iu }).click();
  await expect(page).toHaveURL(/\/about/u);
  await expect(page.getByRole('heading', { name: /about/iu })).toBeVisible();

  await page.goto('/non-existent-route');
  await expect(page.getByRole('heading', { name: /404/iu })).toBeVisible();
});
