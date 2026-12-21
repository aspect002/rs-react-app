import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { App } from './App';

const mockCharactersPage1 = {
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

const mockCharactersPage2 = {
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

beforeEach(() => {
  vi.restoreAllMocks();
});

it('redirects from / to catalog and renders characters with pagination', async () => {
  const user = userEvent.setup();
  vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
    const url = String(input);
    const data = url.includes('page=2') ? mockCharactersPage2 : mockCharactersPage1;
    return Promise.resolve(new Response(JSON.stringify(data), { status: 200 }));
  });

  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  );

  expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /previous/iu })).toBeDisabled();

  await user.click(screen.getByRole('button', { name: /search/iu }));
  await user.click(screen.getByRole('button', { name: /next/iu }));
  expect(await screen.findByText('Morty Smith')).toBeInTheDocument();
  expect(screen.getByText(/page 2 of 2/iu)).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /previous/iu }));
  expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
});

it('searches characters and opens character detail view', async () => {
  const user = userEvent.setup();
  vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
    const url = String(input);
    if (url.endsWith('/character/2')) {
      return Promise.resolve(
        new Response(JSON.stringify(mockCharactersPage2.results[0]), { status: 200 }),
      );
    }
    const data = url.includes('name=Morty') ? mockCharactersPage2 : mockCharactersPage1;
    return Promise.resolve(new Response(JSON.stringify(data), { status: 200 }));
  });

  render(
    <MemoryRouter initialEntries={['/characters?page=2']}>
      <App />
    </MemoryRouter>,
  );

  await screen.findByText('Rick Sanchez');
  await user.type(screen.getByPlaceholderText(/search characters/iu), 'Morty');
  await user.click(screen.getByRole('button', { name: /search/iu }));

  expect(await screen.findByText(/page 1 of 2/iu)).toBeInTheDocument();
  await user.click(screen.getByRole('link', { name: /morty smith/iu }));

  expect(await screen.findByText(/location: citadel of ricks/iu)).toBeInTheDocument();
  await user.click(screen.getByRole('link', { name: /close/iu }));
  await waitFor(() => {
    expect(screen.queryByText(/location: citadel of ricks/iu)).not.toBeInTheDocument();
  });
});

it('switches detail view and handles errors and 404', async () => {
  const user = userEvent.setup();
  vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
    const url = String(input);
    if (url.endsWith('/character/999')) return Promise.resolve(new Response(null, { status: 404 }));
    if (url.endsWith('/character/1')) {
      return Promise.resolve(
        new Response(JSON.stringify(mockCharactersPage1.results[0]), { status: 200 }),
      );
    }
    if (url.includes('page=9')) return Promise.resolve(new Response(null, { status: 500 }));
    return Promise.resolve(new Response(JSON.stringify(mockCharactersPage1), { status: 200 }));
  });

  const { unmount } = render(
    <MemoryRouter initialEntries={['/characters/999?page=1']}>
      <App />
    </MemoryRouter>,
  );

  expect(await screen.findByText(/failed to fetch character/iu)).toBeInTheDocument();
  await user.click(screen.getByRole('link', { name: /rick sanchez/iu }));
  expect(await screen.findByText(/origin: earth/iu)).toBeInTheDocument();
  await user.click(screen.getByRole('link', { name: /about/iu }));
  expect(screen.getByRole('heading', { name: /about/iu })).toBeInTheDocument();
  unmount();

  const { unmount: unmount404 } = render(
    <MemoryRouter initialEntries={['/unknown-page']}>
      <App />
    </MemoryRouter>,
  );
  expect(screen.getByRole('heading', { name: /404/iu })).toBeInTheDocument();
  unmount404();

  render(
    <MemoryRouter initialEntries={['/characters?page=9']}>
      <App />
    </MemoryRouter>,
  );
  expect(await screen.findByText(/failed to fetch characters/iu)).toBeInTheDocument();
});
