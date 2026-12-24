import { useState } from "react";
import Search from "./search";
import Users from "./users";
import Logout from "./logout";
import Avatar from "../../components/Avatar";
import Usegetallusers from "../../context/Usegetallusers";
import { useAuth } from "../../context/AuthProviderContext";

const Left = ({ onOpenChat }) => {
  const [usersdata, loading, failed] = Usegetallusers();
  const [authUser] = useAuth();
  const [searchword, setsearchword] = useState("");

  const word = searchword.trim().toLowerCase();
  const matches = usersdata.filter(
    ({ fullname, email }) =>
      fullname?.toLowerCase().includes(word) || email?.toLowerCase().includes(word)
  );

  return (
    <>
      <header className="flex h-16 flex-none items-center gap-3 px-4">
        <Avatar user={authUser.user} />
        <p className="min-w-0 flex-1 truncate font-semibold">{authUser.user.fullname}</p>
        <Logout />
      </header>
      <Search value={{ searchword, setsearchword }} />
      <Users
        usersdata={matches}
        loading={loading}
        failed={failed}
        searching={word !== ""}
        onOpenChat={onOpenChat}
      />
    </>
  );
};

export default Left;
