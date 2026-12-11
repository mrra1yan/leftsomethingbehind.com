import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReportModal from './ReportModal.jsx';

function Harness({ onClose }) {
  return (
    <>
      <button type="button">Opener</button>
      <ReportModal isOpen onClose={onClose} />
    </>
  );
}

describe('ReportModal', () => {
  it('is a labelled modal dialog that takes focus', () => {
    render(<Harness onClose={() => {}} />);
    const dialog = screen.getByRole('dialog', { name: 'Report an item' });
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  it('closes on Escape', async () => {
    const onClose = vi.fn();
    render(<Harness onClose={onClose} />);
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('keeps Tab focus inside the dialog', async () => {
    render(<Harness onClose={() => {}} />);
    const dialog = screen.getByRole('dialog');
    // Tab through every focusable element; focus must never leave the dialog.
    for (let i = 0; i < 12; i += 1) {
      await userEvent.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
    }
  });
});
