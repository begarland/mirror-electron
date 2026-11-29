// Shows Charlie's progress (sticker chart, teeth, potty) from Charlie Counter.
//
// The page is unlocked by a secret key in its URL, so the URL is NOT kept in this
// (public) repo. Put it in frontend-vite/.env.local on the mirror (git-ignored):
//
//   VITE_CHARLIE_MIRROR_URL=https://charlie-counter.vercel.app/mirror?key=...&tz=America/Denver
//
// then rebuild (scripts/launch-electron.sh does that). With no URL set, nothing shows.
const url = import.meta.env.VITE_CHARLIE_MIRROR_URL as string | undefined;

const CharlieProgress = () => {
  if (!url) return null;
  return (
    <div className="w-full flex-1 min-h-0 px-12 pb-6">
      <iframe
        src={url}
        title="Charlie's progress"
        className="w-full h-full border-0 bg-black"
        scrolling="no"
      />
    </div>
  );
};

export default CharlieProgress;
