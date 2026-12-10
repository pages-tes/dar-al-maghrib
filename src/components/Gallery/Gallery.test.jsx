import { act, fireEvent, render, screen } from '@testing-library/react';
import { Gallery } from './Gallery';

test('renders Gallery title, 6 Moroccan photos, and lightbox navigation', () => {
  jest.useFakeTimers();
  render(<Gallery />);

  expect(
    screen.getByRole('heading', { name: /a glimpse of morocco/i })
  ).toBeInTheDocument();
  expect(
    screen.getByText(/discover our dishes, atmosphere and traditions\./i)
  ).toBeInTheDocument();

  // Open first gallery item
  fireEvent.click(
    screen.getByRole('button', {
      name: /open moroccan table decoration in gallery lightbox/i,
    })
  );

  const dialog = screen.getByRole('dialog');
  expect(dialog).toBeInTheDocument();
  expect(dialog).toHaveTextContent('1 / 6');

  // Navigate to next image
  fireEvent.click(screen.getByRole('button', { name: /next image/i }));
  expect(dialog).toHaveTextContent('2 / 6');
  expect(dialog).toHaveTextContent('Traditional Moroccan Restaurant Interior');

  // Navigate to previous image
  fireEvent.click(screen.getByRole('button', { name: /previous image/i }));
  expect(dialog).toHaveTextContent('1 / 6');

  // Close lightbox with animated exit
  fireEvent.click(
    screen.getByRole('button', { name: /close gallery lightbox/i })
  );
  act(() => {
    jest.advanceTimersByTime(300);
  });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  jest.useRealTimers();
});
