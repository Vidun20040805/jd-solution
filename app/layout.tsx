import type { Metadata } from 'next';
import '@fontsource-variable/montserrat';
import '@fontsource-variable/noto-sans-sinhala';
import './globals.css';

const title = 'JD Solution | Sri Lanka’s Premier Agency for Teachers and Businesses';
const description = 'Photoshoots, video editing, social media management, websites, LMS and marketing for teachers and businesses in Sri Lanka.';

export const metadata: Metadata = {
  metadataBase: new URL('https://jd-solution.vercel.app'), // domain එක ගත්තම මෙතන මාරු කරන්න
  title, description,
  openGraph: { title, description, type: 'website', locale: 'en_LK', siteName: 'JD Solution' },
  twitter: { card: 'summary_large_image', title, description },
};

// sets the saved theme before the first paint, so the page never flashes
const early = `try{var t=localStorage.getItem('jd-theme');if(t)document.documentElement.dataset.mode=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: early }} /></head>
      <body>{children}</body>
    </html>
  );
}
