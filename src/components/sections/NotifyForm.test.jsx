import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NotifyForm from './NotifyForm.jsx';

describe('NotifyForm', () => {
  it('asks for an email when submitted empty', async () => {
    render(<NotifyForm />);
    await userEvent.click(screen.getByRole('button', { name: 'Notify Me' }));
    expect(screen.getByText('Please enter your email address.')).toBeTruthy();
    expect(screen.getByLabelText('Your email address').getAttribute('aria-invalid')).toBe('true');
  });

  it('rejects a malformed email', async () => {
    render(<NotifyForm />);
    await userEvent.type(screen.getByLabelText('Your email address'), 'not-an-email');
    await userEvent.click(screen.getByRole('button', { name: 'Notify Me' }));
    expect(screen.getByText('Please enter a valid email address.')).toBeTruthy();
  });

  it('shows a confirmation for a valid email', async () => {
    render(<NotifyForm />);
    await userEvent.type(screen.getByLabelText('Your email address'), 'friend@example.com');
    await userEvent.click(screen.getByRole('button', { name: 'Notify Me' }));
    expect(screen.getByRole('status').textContent).toContain("we'll let you know");
  });
});
