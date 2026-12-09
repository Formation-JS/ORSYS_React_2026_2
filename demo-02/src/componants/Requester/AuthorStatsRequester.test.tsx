import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw/http';
import { render, screen } from '@testing-library/react';
import AuthorStatsRequester from './AuthorStatsRequester';
import { act } from 'react';

// Config local de MSW
const server = setupServer(
  http.get('/api/stats/authors', () => HttpResponse.json({
    "count": 42,
    "averagePosts": 0.6,
    "mostProlific": {
      "name": "example",
      "postCount": 22
    }
  }))
);

// Config local du test
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

// Test
describe('AuthorStatsRequester', () => {

  it('should display stats when rendering', async () => {
    // Arrange & Act
    await act(async () => render(<AuthorStatsRequester />));
    const expectedCount = 'Nombre d\'auteur : 42';
    const expectedAuthor = 'example';

    // Assert
    await screen.findByText(expectedCount);
    const actuals = screen.getAllByRole('paragraph');

    expect(actuals).toHaveLength(3);
    expect(actuals[0]).toHaveTextContent(expectedCount);
    expect(actuals.at(-1)).toHaveTextContent(expectedAuthor);
  });

});