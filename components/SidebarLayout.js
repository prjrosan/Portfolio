import Head from 'next/head';
import Sidebar from './Sidebar';

export default function SidebarLayout({ children, title = "PRAJA ROSAN - Portfolio", description = "AI Student and Full-Stack Developer from Nepal studying in Japan." }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="UTF-8" />
        
        {/* Open Graph */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <div className="min-h-screen bg-base flex">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <main className="flex-1 lg:ml-0 min-h-screen">
          <div className="lg:pl-6 pt-16 lg:pt-0">
            {children}
          </div>
        </main>
      </div>
    </>
  );
} 