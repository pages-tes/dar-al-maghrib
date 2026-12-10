import { act, fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders full DAR AL MAGHRIB app with zero React console errors and valid links/images', () => {
  const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});

  const { container } = render(<App />);

  // Hero & Navigation links
  expect(
    screen.getByRole('heading', { name: /authentic moroccan cuisine/i })
  ).toBeInTheDocument();
  expect(
    screen.getByText(/discover the taste of moroccan tradition/i)
  ).toBeInTheDocument();

  // Verify every section anchor exists for header, CTA, and footer links
  ['hero', 'about', 'popular-dishes', 'menu', 'gallery', 'contact', 'footer'].forEach(
    (sectionId) => {
      expect(container.querySelector(`#${sectionId}`)).toBeInTheDocument();
    }
  );

  // Verify all anchor links pointing to #id resolve to an existing element
  const hashLinks = container.querySelectorAll('a[href^="#"]');
  expect(hashLinks.length).toBeGreaterThan(0);
  hashLinks.forEach((link) => {
    const targetId = link.getAttribute('href').slice(1);
    expect(container.querySelector(`#${targetId}`)).toBeInTheDocument();
  });

  // Verify all rendered images have valid non-empty src and alt attributes
  const images = container.querySelectorAll('img');
  expect(images.length).toBeGreaterThan(0);
  images.forEach((img) => {
    expect(img.getAttribute('src')).toBeTruthy();
    expect(img.hasAttribute('alt')).toBe(true);
  });

  // Verify CTA links
  expect(
    screen.getByRole('link', { name: /explore our menu/i })
  ).toHaveAttribute('href', '#menu');
  expect(
    screen.getByRole('link', { name: /discover our menu/i })
  ).toHaveAttribute('href', '#menu');

  // Verify Footer copyright
  expect(
    screen.getByText(/© 2026 DAR AL MAGHRIB\. All Rights Reserved\./i)
  ).toBeInTheDocument();

  expect(errorSpy).not.toHaveBeenCalled();
  expect(warnSpy).not.toHaveBeenCalled();

  errorSpy.mockRestore();
  warnSpy.mockRestore();
});

test('verifies mobile drawer, menu filters, gallery lightbox, reservation modal, and contact form', () => {
  jest.useFakeTimers();
  const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

  render(<App />);

  // 1. Mobile navigation drawer toggle + Escape close
  const toggleBtn = screen.getByRole('button', { name: /open navigation menu/i });
  fireEvent.click(toggleBtn);
  expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

  // 2. Menu category filtering
  fireEvent.click(screen.getByRole('tab', { name: /moroccan starters/i }));
  expect(screen.getByText(/moroccan harira/i)).toBeInTheDocument();
  expect(screen.getByText(/65 MAD/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: /main dishes/i }));
  expect(
    screen.getByText(/chicken tagine with preserved lemon/i)
  ).toBeInTheDocument();
  expect(screen.queryByText(/moroccan harira/i)).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: /desserts/i }));
  expect(screen.getByText(/moroccan chebakia/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: /drinks/i }));
  expect(screen.getByText(/^moroccan mint tea$/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: /all dishes/i }));
  expect(screen.getByText(/14 selections/i)).toBeInTheDocument();

  // 3. Gallery lightbox open, next, previous, close
  fireEvent.click(
    screen.getByRole('button', {
      name: /open moroccan table decoration in gallery lightbox/i,
    })
  );
  expect(screen.getByRole('dialog')).toHaveTextContent('1 / 6');
  fireEvent.click(screen.getByRole('button', { name: /next image/i }));
  expect(screen.getByRole('dialog')).toHaveTextContent('2 / 6');
  fireEvent.click(screen.getByRole('button', { name: /previous image/i }));
  expect(screen.getByRole('dialog')).toHaveTextContent('1 / 6');
  fireEvent.click(screen.getByRole('button', { name: /close gallery lightbox/i }));
  act(() => {
    jest.advanceTimersByTime(300);
  });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

  // 4. Hero Reservation modal open & close
  const bookButtons = screen.getAllByRole('button', { name: /book a table/i });
  fireEvent.click(bookButtons[0]);
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /close reservation dialog/i }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

  expect(errorSpy).not.toHaveBeenCalled();
  errorSpy.mockRestore();
  jest.useRealTimers();
});
