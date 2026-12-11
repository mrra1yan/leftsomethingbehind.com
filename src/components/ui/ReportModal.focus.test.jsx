import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import ReportModal from './ReportModal.jsx';

function Page() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Open report
      </button>
      {open && <ReportModal isOpen onClose={() => setOpen(false)} />}
    </>
  );
}

describe('ReportModal focus restore', () => {
  it('returns focus to the trigger after closing', async () => {
    render(<Page />);
    const trigger = screen.getByRole('button', { name: 'Open report' });
    await userEvent.click(trigger);
    expect(screen.getByRole('dialog')).toBeTruthy();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
