import { useRouter } from 'next/router';
import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import ReactPlayer from 'react-player';
import Link from 'next/link';
import Head from 'next/head';
import { AppContext } from '../_app';
import ThemeToggle from '../components/ThemeToggle';

const qualityOptions = [
  { key: 'low', label: 'SD' },
  { key: 'mid', label: 'HD' },
  { key: 'high', label: 'FHD' },
  { key: 'hd', label: 'HD+' },
];

export default function ChannelPage() {
  const router = useRouter();
  const { state } = useContext(AppContext);
  const playerRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [quality, setQuality] = useState('low');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const channel = useMemo(
    () => state.find((item) => String(item.id) === String(router.query.pid)),
    [state, router.query.pid]
  );
  const source = channel?.quality?.[quality] || channel?.quality?.low || channel?.quality?.mid || channel?.quality?.high || channel?.quality?.hd;
  const relatedChannels = useMemo(
    () => channel ? state.filter((item) => item.category === channel.category && String(item.id) !== String(channel.id)) : [],
    [state, channel]
  );
  const availableQualities = qualityOptions.filter(({ key }) => channel?.quality?.[key]);

  useEffect(() => {
    if (availableQualities.length && !channel?.quality?.[quality]) {
      setQuality(availableQualities[0].key);
    }
  }, [channel, availableQualities, quality]);

  const toggleFullscreen = async () => {
    if (!playerRef.current) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
    await playerRef.current.requestFullscreen();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-[#080d18] dark:text-slate-50">
      <Head>
        <title>{channel ? `${channel.name} | OurTV` : 'Live TV | OurTV'}</title>
      </Head>
      <header className="border-b border-slate-200/70 bg-white/85 px-4 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#080d18]/90">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 text-xs font-black text-white shadow-lg shadow-sky-500/25">TV</span>
            <span className="text-lg font-extrabold tracking-tight">Our<span className="text-sky-500">TV</span></span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/" className="hidden text-sm font-medium text-slate-500 transition hover:text-sky-500 sm:block dark:text-slate-400">Browse channels</Link>
            <ThemeToggle compact />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {!channel ? (
          <div className="grid min-h-[50vh] place-items-center text-center">
            <div>
              <p className="text-5xl">📡</p>
              <h1 className="mt-4 text-xl font-bold">Channel not found</h1>
              <Link href="/" className="mt-4 inline-block text-sm font-semibold text-sky-500">Back to live channels</Link>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <Link href="/" className="text-xs font-semibold text-slate-500 hover:text-sky-500 dark:text-slate-400">← All channels</Link>
                <div className="mt-2 flex items-center gap-3">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{channel.name}</h1>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:bg-rose-500/10 dark:text-rose-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500" /> Live
                  </span>
                </div>
                <p className="mt-1 text-sm capitalize text-slate-500 dark:text-slate-400">{channel.category || 'Live TV'}{channel.language ? ` · ${channel.language}` : ''}</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="rounded-lg border border-slate-200 px-2.5 py-1.5 dark:border-white/10">● Live stream</span>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
              <section>
                <div ref={playerRef} className="group relative aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl shadow-slate-900/15 ring-1 ring-black/10 dark:shadow-black/40 dark:ring-white/10">
                  {source ? (
                    <ReactPlayer
                      url={source}
                      width="100%"
                      height="100%"
                      playing={playing}
                      playbackRate={speed}
                      controls
                      config={{ file: { attributes: { controlsList: 'nodownload' } } }}
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,#172554,#020617)] text-center text-white">
                      <div>
                        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/5 text-2xl">▶</div>
                        <p className="mt-4 font-semibold">Stream unavailable</p>
                        <p className="mt-1 text-sm text-slate-400">This channel has no playable stream configured.</p>
                      </div>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between bg-gradient-to-b from-black/60 to-transparent p-4">
                    <span className="rounded-full bg-rose-500 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-white">Live</span>
                    <button type="button" onClick={toggleFullscreen} className="pointer-events-auto rounded-lg border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-black/70">
                      Full screen
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/[0.08] dark:bg-slate-900/70">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                      <img src={channel.imgUrl || '/images.png'} alt="" className="h-full w-full object-contain" onError={(event) => { event.currentTarget.src = '/images.png'; }} />
                    </div>
                    <div>
                      <p className="font-semibold">{channel.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Streaming now on OurTV</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button type="button" onClick={() => setPlaying(!playing)} className="rounded-lg bg-sky-500 px-3 py-2 text-xs font-bold text-white transition hover:bg-sky-400">
                      {playing ? 'Pause' : 'Play'}
                    </button>
                    <button type="button" aria-expanded={settingsOpen} onClick={() => setSettingsOpen(!settingsOpen)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold transition hover:border-sky-400 dark:border-white/10">
                      Playback settings
                    </button>
                  </div>
                  {settingsOpen && (
                    <div className="flex w-full flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-3 dark:border-white/10">
                      <div>
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">Quality</p>
                        <div className="flex gap-1.5">
                          {availableQualities.map(({ key, label }) => (
                            <button key={key} type="button" onClick={() => setQuality(key)} className={`rounded-md px-2.5 py-1.5 text-xs font-semibold ${quality === key ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>{label}</button>
                          ))}
                          {!availableQualities.length && <span className="text-xs text-slate-500">Auto</span>}
                        </div>
                      </div>
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Speed
                        <select value={speed} onChange={(event) => setSpeed(Number(event.target.value))} className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-slate-900 dark:border-white/10 dark:bg-slate-800 dark:text-white">
                          {[0.75, 1, 1.25, 1.5, 2].map((rate) => <option key={rate} value={rate}>{rate}×</option>)}
                        </select>
                      </label>
                    </div>
                  )}
                </div>
              </section>

              <aside className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-white/[0.08] dark:bg-slate-900/70">
                <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-4 dark:border-white/[0.08]">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-sky-500">Channel guide</p>
                    <h2 className="mt-1 font-bold">Up next in {channel.category || 'Live TV'}</h2>
                  </div>
                  <span className="rounded-full bg-rose-500/10 px-2 py-1 text-[10px] font-bold uppercase text-rose-500">Live</span>
                </div>
                <div className="max-h-[520px] space-y-1 overflow-y-auto p-2">
                  {[channel, ...relatedChannels].map((item, index) => (
                    <Link key={item.id} href={`/channel/${item.id}`} className={`flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-100 dark:hover:bg-white/[0.05] ${String(item.id) === String(channel.id) ? 'bg-sky-50 ring-1 ring-sky-100 dark:bg-sky-500/10 dark:ring-sky-500/20' : ''}`}>
                      <span className="w-8 shrink-0 text-center text-xs font-semibold text-slate-400">{index === 0 ? 'Now' : `0${index}:00`}</span>
                      <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                        <img src={item.imgUrl || '/images.png'} alt="" className="h-full w-full object-contain" onError={(event) => { event.currentTarget.src = '/images.png'; }} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{item.name}</span>
                        <span className="mt-0.5 block truncate text-xs text-slate-500 dark:text-slate-400">{item.category || 'Live TV'}</span>
                      </span>
                      {String(item.id) === String(channel.id) && <span className="h-2 w-2 rounded-full bg-rose-500" />}
                    </Link>
                  ))}
                  {!relatedChannels.length && (
                    <p className="px-3 py-6 text-center text-sm text-slate-500 dark:text-slate-400">No other channels in this category.</p>
                  )}
                </div>
              </aside>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
