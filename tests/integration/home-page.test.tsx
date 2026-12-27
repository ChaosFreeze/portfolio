import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import HomePage from '@/app/page';
import { PROJECTS } from '@/data/portfolio';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('HomePage integration', () => {
  afterEach(() => {
    window.history.pushState({}, '', '/');
    document.body.style.overflow = '';
    document.body.classList.remove('capture-mode');
  });

  it('enforces wordless project cards and supports opening and closing the Project Story modal', async () => {
    const user = userEvent.setup();
    const { container } = render(<HomePage />);

    // Verify zero raw HTML entity strings anywhere on the rendered page
    expect(container.textContent).not.toContain('&nearr;');

    const workSection = container.querySelector('#work');
    expect(workSection).not.toBeNull();

    const cards = within(workSection as HTMLElement).getAllByRole('button');
    expect(cards).toHaveLength(PROJECTS.length);

    // Hard design rule: project cards must contain zero visible text
    for (const card of cards) {
      expect(card.textContent?.trim()).toBe('');
    }

    // Open the first project card
    await user.click(cards[0]);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(PROJECTS[0].title)).toBeInTheDocument();
    expect(within(dialog).getByText(PROJECTS[0].challenge)).toBeInTheDocument();
    expect(within(dialog).getByText(PROJECTS[0].approach)).toBeInTheDocument();

    // Close via Escape
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('auto-opens the requested project modal when ?modal=<id> is present in the URL', () => {
    window.history.pushState({}, '', '/?capture=1&modal=1');
    render(<HomePage />);

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(PROJECTS[1].title)).toBeInTheDocument();
    expect(document.body).toHaveClass('capture-mode');
  });

  it('submits the contact form, announces confirmation, and resets fields', async () => {
    const user = userEvent.setup();
    render(<HomePage />);

    const nameInput = screen.getByLabelText('Name') as HTMLInputElement;
    const emailInput = screen.getByLabelText('Email') as HTMLInputElement;
    const messageInput = screen.getByLabelText('Message') as HTMLTextAreaElement;

    await user.type(nameInput, 'Ada Lovelace');
    await user.type(emailInput, 'ada@robotics.de');
    await user.type(messageInput, 'Interested in your NMPC work at TU Dortmund.');

    await user.click(screen.getByRole('button', { name: 'Send message' }));

    expect(
      screen.getByText(/Thanks for reaching out — your note is ready/i)
    ).toBeInTheDocument();
    expect(nameInput.value).toBe('');
    expect(emailInput.value).toBe('');
    expect(messageInput.value).toBe('');
  });
});
