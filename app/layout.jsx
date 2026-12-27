import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import './globals.css';

const title='Teman Canggih — IT Consulting & Software Development';
const description='Teman Canggih builds custom software, integrates applications and reviews cybersecurity risks. Think Beyond. Build Better.';

export const metadata = {title,description,openGraph:{title,description,type:'website'}};

export default function RootLayout({children}) {
  return <html lang="en"><body>{children}</body></html>;
}

