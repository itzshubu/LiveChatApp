import User from "./user";

const Users = ({ usersdata, loading, failed, searching, onOpenChat }) => {
  let note = "";
  if (failed) note = "Couldn't load people. Refresh the page to try again.";
  else if (!loading && usersdata.length === 0)
    note = searching
      ? "No one matches that search."
      : "No one else has signed up yet. People appear here once they join.";

  return (
    <nav aria-label="People" className="scroll-thin min-h-0 flex-1 overflow-y-auto px-2 pb-3">
      {loading &&
        [1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="flex items-center gap-3 p-2.5">
            <div className="skeleton h-11 w-11 flex-none rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-1/2" />
              <div className="skeleton h-3 w-3/4" />
            </div>
          </div>
        ))}
      {note && <p className="px-3 py-6 text-base-content/75">{note}</p>}
      {!loading &&
        usersdata.map((item) => <User key={item._id} data={item} onOpenChat={onOpenChat} />)}
    </nav>
  );
};

export default Users;
