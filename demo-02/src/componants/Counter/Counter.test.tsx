import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Counter from './Counter';
import userEvent from '@testing-library/user-event';

describe('Counter', () => {

  it("should display 0 when rendered initially", async () => {

    // Arrange
    render(<Counter />);

    // Act

    // Assert
    const result = screen.getByText("Compteur : 0");
    expect(result).toBeInTheDocument();
  });

  it("should increment by 1 when clicked without step", async () => {
    const user = userEvent.setup();

    // Arrange
    render(<Counter />);
    const button = screen.getByRole('button');

    // Act
    await user.click(button);

    // Assert
    const result = screen.getByText("Compteur : 1");
    expect(result).toBeInTheDocument();
  });

  it("should display 0.3 when clicked 3 times with step 0.1", async () => {
    const user = userEvent.setup();

    // Arrange
    render(<Counter step={0.1} />);
    const button = screen.getByRole('button');

    // Act
    await user.tripleClick(button);

    // Assert
    const result = screen.getByText("Compteur : 0.3");
    expect(result).toBeInTheDocument();
  });

});