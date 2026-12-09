import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import DateOfDay from './DateOfDay';
import { getToday } from '../../helpers/date.helper';

// Mock de la dépendence
vi.mock('../../helpers/date.helper');

describe("DateOfDay", () => {

  it("should display today's date when rendered", async () => {

    // Config du mock
    vi.mocked(getToday).mockReturnValue(new Date(2025, 9, 7));

    // Testing
    const expected = "Nous sommes le 7 octobre 2025";
    render(<DateOfDay />);

    const actual = screen.getByRole("paragraph");
    expect(actual).toHaveTextContent(expected);
  });

});