import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/poppins/latin-800.css';
import './globals.css';

export const metadata = {
  title: 'Teman Canggih — Think Beyond. Build Better.',
  description: 'Teman Canggih is an independent multidisciplinary team creating technology and business solutions with purpose.',
  openGraph: {
    title: 'Teman Canggih — Think Beyond. Build Better.',
    description: 'Technology & Business Solutions',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
