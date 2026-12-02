// Charlie's progress from Charlie Counter, in two pieces:
//   <CharlieTrain />  his sticker train, one row across the bottom of the mirror
//   <CharlieStats />  teeth / potty / stickers for today, in the right-hand column
//
// The page is unlocked by a secret key in its URL, so the URL is NOT kept in this
// repo. Put it in frontend-vite/.env.local on the mirror (git-ignored):
//
//   VITE_CHARLIE_MIRROR_URL=https://charlie-counter.vercel.app/mirror?key=...&tz=America/Denver
//
// then rebuild (scripts/launch-electron.sh does that). With no URL set, nothing shows.
const base = import.meta.env.VITE_CHARLIE_MIRROR_URL as string | undefined;
const withView = (view: string) => (base ? `${base}${base.includes("?") ? "&" : "?"}view=${view}` : "");

const Frame = ({ view, title }: { view: string; title: string }) => (
  <iframe src={withView(view)} title={title} className="w-full h-full border-0 bg-black" scrolling="no" />
);

export const CharlieTrain = () =>
  base ? (
    <div className="absolute bottom-0 left-0 right-0 h-28 px-8 pb-2 pointer-events-none">
      <Frame view="train" title="Charlie's sticker train" />
    </div>
  ) : null;

export const CharlieStats = () =>
  base ? (
    <div className="w-full flex-1 min-h-[7rem] max-h-56 mt-2">
      <Frame view="stats" title="Charlie's progress today" />
    </div>
  ) : null;
