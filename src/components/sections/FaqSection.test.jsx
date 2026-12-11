import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FaqSection from './FaqSection.jsx';
import { faqItems } from '../../data/content.js';

describe('FaqSection', () => {
  it('keeps collapsed answers out of the accessibility tree', () => {
    render(<FaqSection />);
    const question = screen.getByRole('button', { name: faqItems[0].question });
    expect(question.getAttribute('aria-expanded')).toBe('false');
    // Hidden answers are not exposed as a region to assistive tech.
    expect(screen.queryByRole('region', { name: faqItems[0].question })).toBeNull();
  });

  it('opens and closes an answer from the question button', async () => {
    render(<FaqSection />);
    const question = screen.getByRole('button', { name: faqItems[0].question });
    await userEvent.click(question);
    expect(question.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('region', { name: faqItems[0].question }).textContent).toContain(faqItems[0].answer);
    await userEvent.click(question);
    expect(question.getAttribute('aria-expanded')).toBe('false');
  });
});
