import Head from 'next/head';
import react from 'react';
import { useState, useEffect } from 'react';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  const [channel, setChannel] = useState([]);
  const [mes, setMes] = useState('Loading Channels');
  const [themePreference, setThemePreference] = useState('system');
  const getChannel = (url) => {
    return fetch(url)
      .then((res) => res.json())
      .then((res) => res)
      .catch((err) => console.log(err));
  };
  const refreshChannels = async () => {
    const res = await getChannel('/api/getchannel');
    if (res?.data == null) {
      setMes('Some Error Occurs Try Again in 5 mins Later');
      return [];
    }
    setChannel(res.data);
    setMes('');
    return res.data;
  };
  useEffect(() => {
    if (channel.length == 0) {
      refreshChannels();
    }
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    setThemePreference(saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system');
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', themePreference);
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => {
      const useDark = themePreference === 'dark' || (themePreference === 'system' && media.matches);
      document.documentElement.classList.toggle('dark', useDark);
      document.documentElement.style.colorScheme = useDark ? 'dark' : 'light';
      const themeColor = document.querySelector('meta[name="theme-color"]');
      if (themeColor) {
        themeColor.setAttribute('content', useDark ? '#020617' : '#f8fafc');
      }
    };
    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [themePreference]);

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no"
        />
        <meta name="description" content="OurTv" />
        <meta name="keywords" content="Keywords" />
        <title>OurTv</title>

        <link rel="manifest" href="/manifest.json" />
        <link
          href="/icons/favicon-16x16.png"
          rel="icon"
          type="image/png"
          sizes="16x16"
        />
        <link
          href="/icons/favicon-32x32.png"
          rel="icon"
          type="image/png"
          sizes="32x32"
        />
        <link rel="apple-touch-icon" href="/apple-icon.png"></link>
        <meta name="theme-color" content="#317EFB" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'system';var d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light'}catch(e){}})();`,
          }}
        />
      </Head>
    <AppContext.Provider
      value={{
        state:  channel,
        message: mes,
        refreshChannels,
        themePreference,
        setThemePreference
      }}
    > 
      <Component {...pageProps}/>
      
    </AppContext.Provider>
    </>
  );
}

export default MyApp;

export const AppContext = react.createContext();