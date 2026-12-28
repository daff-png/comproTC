import localFont from 'next/font/local';
import './globals.css';

const poppins=localFont({
  src:[
    {path:'../node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff2',weight:'400'},
    {path:'../node_modules/@fontsource/poppins/files/poppins-latin-500-normal.woff2',weight:'500'},
    {path:'../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2',weight:'600'},
  ],
  display:'swap',
  fallback:['Arial','sans-serif'],
});

export default function RootLayout({children}) {
  return <html lang="en" className={poppins.className}><body>{children}</body></html>;
}

