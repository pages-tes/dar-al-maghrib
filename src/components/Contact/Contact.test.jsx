import { fireEvent, render, screen } from '@testing-library/react';
import { Contact } from './Contact';

test('renders Visit Us info, WhatsApp link, and validates reservation form', () => {
  render(<Contact />);

  expect(screen.getByRole('heading', { name: /visit us/i })).toBeInTheDocument();
  expect(screen.getByText(/^ben slimane, morocco$/i)).toBeInTheDocument();
  expect(screen.getByText(/^\+212 6 00 00 00 00$/i)).toBeInTheDocument();
  expect(screen.getByText(/monday – sunday/i)).toBeInTheDocument();

  const whatsappLink = screen.getByRole('link', { name: /chat on whatsapp/i });
  expect(whatsappLink).toHaveAttribute(
    'href',
    expect.stringContaining('https://wa.me/212600000000')
  );

  // Trigger validation errors on empty submit
  fireEvent.click(screen.getByRole('button', { name: /confirm reservation/i }));
  expect(
    screen.getByText(/please enter your full name/i)
  ).toBeInTheDocument();
  expect(
    screen.getByText(/please enter a valid email address/i)
  ).toBeInTheDocument();

  // Fill valid demo values and submit
  fireEvent.change(screen.getByLabelText(/full name/i), {
    target: { value: 'Youssef Berrada' },
  });
  fireEvent.change(screen.getByLabelText(/phone number/i), {
    target: { value: '+212 6 00 00 00 00' },
  });
  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: 'youssef@example.com' },
  });
  fireEvent.change(screen.getByLabelText(/reservation date/i), {
    target: { value: '2026-12-20' },
  });
  fireEvent.change(screen.getByLabelText(/reservation time/i), {
    target: { value: '20:00' },
  });
  fireEvent.change(screen.getByLabelText(/number of guests/i), {
    target: { value: '4 Guests' },
  });

  fireEvent.click(screen.getByRole('button', { name: /confirm reservation/i }));

  expect(
    screen.getByRole('heading', { name: /reservation request previewed/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent(
    /has not been transmitted or confirmed/i
  );
});
