import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Footer } from './Footer';

test('renders DAR AL MAGHRIB footer brand, links, demo contact, hours, and copyright', () => {
  render(
    <MemoryRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Footer />
    </MemoryRouter>
  );

  expect(screen.getByText('DAR AL MAGHRIB')).toBeInTheDocument();
  expect(screen.getByText('Authentic Moroccan Cuisine.')).toBeInTheDocument();
  expect(screen.getByText('A taste of Moroccan tradition.')).toBeInTheDocument();

  ['Home', 'About', 'Menu', 'Gallery', 'Contact'].forEach((label) => {
    expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
  });

  expect(
    screen.getByRole('link', { name: /admin · qr menu/i })
  ).toHaveAttribute('href', '/admin');

  expect(screen.getByText(/ben slimane, morocco/i)).toBeInTheDocument();
  expect(screen.getByText(/monday – sunday/i)).toBeInTheDocument();
  expect(screen.getByText(/12:00 pm – 11:00 pm/i)).toBeInTheDocument();
  expect(
    screen.getByText(/© 2026 DAR AL MAGHRIB\. All Rights Reserved\./i)
  ).toBeInTheDocument();

  expect(
    screen.getByRole('img', { name: /instagram \(connected at launch\)/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('img', { name: /facebook \(connected at launch\)/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('img', { name: /x \(connected at launch\)/i })
  ).toBeInTheDocument();
});
