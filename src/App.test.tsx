import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { store } from './store/store';

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              id: 1,
              title: 'Test Product',
              price: 19.99,
              description: 'A test product',
              category: 'test',
              image: 'test-image.jpg',
              rating: { rate: 4.5, count: 10 },
            },
          ]),
      }),
    );
  });

  it('renders the Mini-shop heading and fetched products', async () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>,
    );

    expect(screen.getByRole('heading', { name: /mini-shop/iu })).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: 'Test Product' })).toBeInTheDocument();
  });
});
