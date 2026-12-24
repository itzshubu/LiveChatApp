import { useCallback, useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { useAuth } from "./AuthProviderContext";
import { ConversationContext } from "./ConversationContext";
import { useSoketHook } from "./SocketContext";

function Usegetallusers() {
  const [allusers, setAllusers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [authUser] = useAuth();
  const { onlineUsers } = useSoketHook();
  const { setConversation, unread } = useContext(ConversationContext);
  const knownIds = useRef(new Set());

  const getusers = useCallback(async () => {
    try {
      // the login cookie is sent by the browser on its own
      const { data } = await axios.get("/api/user/allusers");
      knownIds.current = new Set(data.map((user) => user._id));
      setAllusers(data);
      setFailed(false);
      return data;
    } catch (error) {
      console.log("Error  in usegetAllUsers :" + error);
      return null;
    }
  }, []);

  // first load: also open the first chat
  useEffect(() => {
    async function firstLoad() {
      const data = await getusers();
      if (!data) setFailed(true);
      else if (data[0]) setConversation(data[0]);
      setLoading(false);
    }
    firstLoad();
  }, [getusers, setConversation]);

  // someone we don't have in the list came online or wrote to us: they signed up
  // after this page was opened, so load the list again
  useEffect(() => {
    if (loading) return;
    const isNew = (id) => id !== authUser.user._id && !knownIds.current.has(id);
    if ([...onlineUsers, ...Object.keys(unread)].some(isNew)) getusers();
  }, [onlineUsers, unread, loading, authUser, getusers]);

  return [allusers, loading, failed];
}

export default Usegetallusers;
