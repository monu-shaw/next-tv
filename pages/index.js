import Head from 'next/head';
import { useContext, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AppContext } from './_app';
import Search from './components/search';
import ThemeToggle from './components/ThemeToggle';

function ChannelCard({ channel, featured = false }) {
  return (
    <Link
      href={`/channel/${channel.id}`}
      className={`group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-lg dark:border-white/[0.08] dark:bg-slate-900 ${
        featured ? 'w-64 sm:w-72' : 'w-52'
      }`}
    >
      <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
        <img
          src={channel.imgUrl || '/images.png'}
          alt=""
          className="h-full w-full object-contain"
          onError={(event) => {
            event.currentTarget.src = '/images.png';
          }}
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-slate-900 dark:text-white">{channel.name}</p>
        <p className="mt-1 truncate text-xs capitalize text-slate-500 dark:text-slate-400">
          {channel.category || 'Live TV'}{channel.language ? ` · ${channel.language}` : ''}
        </p>
      </div>
      <span className="h-2 w-2 shrink-0 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.65)]" aria-label="Live" />
    </Link>
  );
}

export default function Home() {
  const { state, message } = useContext(AppContext);
  const [channels, setChannels] = useState(state);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setChannels(state);
  }, [state]);

  const categories = useMemo(() => {
    const names = [...new Set(channels.map((channel) => channel.category).filter(Boolean))];
    return names.map((name) => ({
      name,
      channels: channels.filter((channel) => channel.category === name),
    }));
  }, [channels]);

  const featured = channels[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 transition-colors dark:bg-[#080d18] dark:text-slate-50">
      <Head>
        <title>OurTV | Live television</title>
        <meta name="description" content="Browse and watch live TV channels on OurTV." />
      </Head>

      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 px-4 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#080d18]/90">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-xs font-black text-white shadow-lg shadow-sky-500/25">TV</span>
            <span className="text-lg font-extrabold tracking-tight">Our<span className="text-sky-500">TV</span></span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-500 md:flex dark:text-slate-400">
            <a href="#channels" className="text-slate-900 dark:text-white">Live TV</a>
            <a href="#categories" className="transition hover:text-sky-500">Categories</a>
          </nav>
          <div className="flex items-center gap-2">
            <Search display={searchOpen} setDisplay={setSearchOpen} channel={channels} setChannel={setChannels} defChannel={state} />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        {featured && (
          <section className="relative mb-10 overflow-hidden rounded-[28px] bg-[#101a2d] text-white shadow-2xl shadow-slate-900/10 dark:shadow-black/30">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(14,165,233,0.28),transparent_42%),linear-gradient(110deg,#101a2d_10%,#142c4c_100%)]" />
            <div className="absolute -right-10 -top-20 h-80 w-80 rounded-full border border-white/[0.08] sm:right-12 sm:top-[-8rem]" />
            <div className="absolute right-8 top-8 hidden h-64 w-64 rounded-full border border-white/[0.08] sm:block" />
            <div className="relative flex min-h-[280px] flex-col justify-between gap-8 p-6 sm:min-h-[320px] sm:flex-row sm:items-center sm:px-10 sm:py-9">
              <div className="max-w-xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-500/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-rose-200">
                  <span className="h-2 w-2 rounded-full bg-rose-500" /> On air now
                </div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">Your live TV lineup</p>
                <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Entertainment,<br className="hidden sm:block" /> always on.</h1>
                <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
                  {message || `${channels.length} live ${channels.length === 1 ? 'channel' : 'channels'} ready to watch.`}
                </p>
                <Link href={`/channel/${featured.id}`} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-400">
                  <span aria-hidden="true">▶</span> Watch {featured.name}
                </Link>
              </div>
              <Link href={`/channel/${featured.id}`} className="group relative mx-auto grid h-44 w-44 shrink-0 place-items-center rounded-[28px] border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur sm:mx-8 sm:h-52 sm:w-52">
                <img
                  src={featured.imgUrl || '/images.png'}
                  alt={featured.name}
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                  onError={(event) => {
                    event.currentTarget.src = '/images.png';
                  }}
                />
                <span className="absolute -bottom-3 rounded-full border border-white/10 bg-slate-950 px-3 py-1 text-xs font-semibold text-white">{featured.name}</span>
              </Link>
            </div>
          </section>
        )}

        <section id="channels" className="mb-10">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-600 dark:text-sky-400">The guide</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight">Live channels</h2>
            </div>
            <span className="rounded-full bg-slate-200/70 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/[0.07] dark:text-slate-300">
              {channels.length} channels
            </span>
          </div>
          {channels.length ? (
            <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-3">
              {channels.map((channel) => <ChannelCard key={channel.id} channel={channel} featured />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 py-12 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
              {message || 'No channels match your search.'}
            </div>
          )}
        </section>

        {categories.length > 0 && (
          <section id="categories" className="space-y-8">
            {categories.map(({ name, channels: categoryChannels }) => (
              <div key={name}>
                <div className="mb-3 flex items-center gap-3">
                  <h2 className="text-lg font-bold capitalize">{name}</h2>
                  <span className="text-xs text-slate-400">{categoryChannels.length} channels</span>
                  <div className="h-px flex-1 bg-slate-200 dark:bg-white/[0.08]" />
                </div>
                <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-3">
                  {categoryChannels.map((channel) => <ChannelCard key={channel.id} channel={channel} />)}
                </div>
              </div>
            ))}
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200/70 px-4 py-6 text-center text-xs text-slate-500 dark:border-white/[0.07] dark:text-slate-500">
        OurTV · Your screen, your channels
      </footer>
    </div>
  );
}
