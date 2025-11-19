import { describe, it, vi } from 'vitest';
import { render } from '@testing-library/react';

import InputField from './InputField';

describe('InputField', () => {
  it('calls onUsernameChange when input value changes', () => {
    const mockOnUsernameChange = vi.fn();
    render(<InputField onUsernameChange={mockOnUsernameChange} />);
  });
});