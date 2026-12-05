// Charlie's progress from Charlie Counter, in two pieces:
//   <CharlieTrain />  his sticker train, one row across the bottom of the mirror
//   <CharlieStats />  teeth / potty / stickers for today, in the right-hand column
//
// The page is unlocked by a secret key in its URL, so the URL is NOT kept in this
// repo. Put it in frontend-vite/.env.local on the mirror (git-ignored):
//
//   VITE_CHARLIE_MIRROR_URL=https://charlie-counter.vercel.app/mirror?key=...&tz=America/Denver
//
// then rebuild (scripts/launch-electron.sh does that). With no URL set, a small note shows instead.
const base = import.meta.env.VITE_CHARLIE_MIRROR_URL as string | undefined;
const withView = (view: string) => (base ? `${base}${base.includes("?") ? "&" : "?"}view=${view}` : "");

const Frame = ({ view, title }: { view: string; title: string }) => (
  <iframe src={withView(view)} title={title} className="w-full h-full border-0 bg-black" scrolling="no" />
);

// Shown in place of the panels when the URL is missing, so it's obvious what to fix.
const Missing = () => (
  <p className="text-slate-500 text-xl font-chalkboard text-center">
    Charlie's chart is off: VITE_CHARLIE_MIRROR_URL is missing from frontend-vite/.env.local
  </p>
);

export const CharlieTrain = () => (
  <div className="absolute bottom-0 left-0 right-0 h-28 px-8 pb-2 pointer-events-none flex items-end justify-center">
    {base ? <Frame view="train" title="Charlie's sticker train" /> : <Missing />}
  </div>
);

export const CharlieStats = () =>
  base ? (
    <div className="w-full flex-1 min-h-[7rem] max-h-56 mt-2">
      <Frame view="stats" title="Charlie's progress today" />
    </div>
  ) : null; // the train strip shows the "missing" note
