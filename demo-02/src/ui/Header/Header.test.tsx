import { describe, expect, it } from 'vitest';
import Header from './Header';
import { render, screen } from '@testing-library/react';


describe('Header', () => {

  it('should display title in h1 when rendered', async () => {
    render(<Header/>);
    const title = screen.getByRole('heading', { level: 1});
    expect(title).toHaveTextContent('Demo Testing');
  });

});