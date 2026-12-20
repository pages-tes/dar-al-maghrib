import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QRCodeMenu } from './QRCodeMenu';
import { PublicMenuPage } from '../PublicMenuPage/PublicMenuPage';
import { getPublicMenuUrl, normalizeOrigin } from '../../data/restaurantConfig';

const mockSave = jest.fn();
jest.mock('jspdf', () => ({
  jsPDF: jest.fn().mockImplementation(() => ({
    internal: { pageSize: { getWidth: () => 210, getHeight: () => 297 } },
    setFillColor: jest.fn(),
    rect: jest.fn(),
    roundedRect: jest.fn(),
    setDrawColor: jest.fn(),
    setLineWidth: jest.fn(),
    setTextColor: jest.fn(),
    setFont: jest.fn(),
    setFontSize: jest.fn(),
    text: jest.fn(),
    addImage: jest.fn(),
    save: mockSave,
  })),
}));

beforeEach(() => {
  window.localStorage.clear();
  window.scrollTo = jest.fn();
  mockSave.mockClear();
  HTMLCanvasElement.prototype.getContext = jest.fn(() => ({
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    font: '',
    textAlign: '',
    fillRect: jest.fn(),
    strokeRect: jest.fn(),
    save: jest.fn(),
    restore: jest.fn(),
    translate: jest.fn(),
    rotate: jest.fn(),
    scale: jest.fn(),
    fill: jest.fn(),
    fillText: jest.fn(),
    drawImage: jest.fn(),
  }));
  HTMLCanvasElement.prototype.toDataURL = jest.fn(
    () => 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUg=='
  );
});

test('never generates localhost URLs for QR codes', () => {
  expect(getPublicMenuUrl()).toBe('https://dar-al-maghrib.netlify.app/menu');
  expect(normalizeOrigin('http://localhost:3000')).toBeNull();
  expect(normalizeOrigin('http://127.0.0.1:3010')).toBeNull();
  expect(normalizeOrigin('https://my-moroccan-site.netlify.app/')).toBe(
    'https://my-moroccan-site.netlify.app'
  );
});

test('renders QR Code Menu actions (PNG, PDF, Print, Copy URL) and rejects localhost override', async () => {
  const writeTextMock = jest.fn().mockResolvedValue();
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: writeTextMock },
    configurable: true,
  });
  const printMock = jest.spyOn(window, 'print').mockImplementation(() => {});

  render(
    <MemoryRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <QRCodeMenu />
    </MemoryRouter>
  );

  expect(
    screen.getByRole('heading', { name: /qr code menu/i })
  ).toBeInTheDocument();
  expect(
    screen.getByText('https://dar-al-maghrib.netlify.app/menu', {
      selector: 'code',
    })
  ).toBeInTheDocument();

  // Reject localhost input
  fireEvent.change(
    screen.getByLabelText(/custom netlify \/ production domain/i),
    { target: { value: 'http://localhost:3000' } }
  );
  fireEvent.click(screen.getByRole('button', { name: /apply url/i }));
  expect(
    screen.getByText(/localhost is not allowed for qr codes/i)
  ).toBeInTheDocument();

  // Accept valid Netlify domain
  fireEvent.change(
    screen.getByLabelText(/custom netlify \/ production domain/i),
    { target: { value: 'https://daralmaghrib-live.netlify.app' } }
  );
  fireEvent.click(screen.getByRole('button', { name: /apply url/i }));
  expect(
    screen.getByText('https://daralmaghrib-live.netlify.app/menu', {
      selector: 'code',
    })
  ).toBeInTheDocument();

  // Copy URL
  fireEvent.click(screen.getByRole('button', { name: /copy menu url/i }));
  await waitFor(() => {
    expect(writeTextMock).toHaveBeenCalledWith(
      'https://daralmaghrib-live.netlify.app/menu'
    );
  });
  await screen.findByText(/public menu url copied to clipboard/i);

  // Download PNG
  fireEvent.click(screen.getByRole('button', { name: /download qr code \(png\)/i }));
  expect(
    await screen.findByText(/qr code png downloaded successfully/i)
  ).toBeInTheDocument();

  // Download PDF (async dynamic import of jspdf)
  fireEvent.click(screen.getByRole('button', { name: /download qr code \(pdf\)/i }));
  await waitFor(() => {
    expect(mockSave).toHaveBeenCalledWith('dar-al-maghrib-menu-qr.pdf');
  });

  // Print QR Code
  fireEvent.click(screen.getByRole('button', { name: /print qr code/i }));
  expect(printMock).toHaveBeenCalled();

  printMock.mockRestore();
});

test('PublicMenuPage renders public menu directly without login and supports table query param', () => {
  render(
    <MemoryRouter
      initialEntries={['/menu?table=5']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <PublicMenuPage />
    </MemoryRouter>
  );

  expect(screen.getByText('Table 5')).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: /curated flavors of morocco/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: /moroccan starters/i })).toBeInTheDocument();
});
