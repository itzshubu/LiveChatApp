// Shared frame for the login and signup pages.
const sampleChat = [
  { me: false, text: "Are we still on for 6?" },
  { me: true, text: "Yes, leaving in ten minutes." },
  { me: false, text: "Great, I'll get us a table." },
];

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-[#1d4ed8] p-12 text-white lg:flex xl:p-16">
        <Brand />
        <div aria-hidden="true" className="flex w-full max-w-lg flex-col gap-4 self-center text-xl">
          {sampleChat.map(({ me, text }) => (
            <p
              key={text}
              className={`max-w-[80%] rounded-3xl px-6 py-4 ${
                me
                  ? "self-end rounded-br-md bg-[#0f2f8f]"
                  : "self-start rounded-bl-md bg-white text-[#141b2b]"
              }`}
            >
              {text}
            </p>
          ))}
        </div>
        <p className="max-w-md text-lg">
          Messages arrive the moment they are sent, and you can see who is online.
        </p>
      </aside>

      <main className="flex flex-col items-center bg-base-100 px-5 py-8 sm:justify-center">
        <div className="w-full max-w-sm">
          <div className="mb-10 text-accent lg:hidden">
            <Brand />
          </div>
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="mb-8 mt-2 text-base-content/75">{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
};

const Brand = () => (
  <div className="flex items-center gap-2.5 text-xl font-semibold">
    <svg viewBox="0 0 32 32" className="h-8 w-8" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M8 3h16a6 6 0 0 1 6 6v9a6 6 0 0 1-6 6H14l-7 6v-6.1A6 6 0 0 1 2 18V9a6 6 0 0 1 6-6zm2 8.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"
      />
    </svg>
    LiveChatApp
  </div>
);

export default AuthLayout;
