import { useContext } from "react";
import { ConversationContext } from "../../context/ConversationContext";
import { useSoketHook } from "../../context/SocketContext";
import Avatar from "../../components/Avatar";

const User = ({ data, onOpenChat }) => {
  const { conversation, setConversation, unread, setUnread } = useContext(ConversationContext);
  const selected = data._id === conversation._id;
  const unreadCount = unread[data._id] || 0;
  const isOnline = useSoketHook().onlineUsers.includes(data._id);

  function open() {
    setConversation(data);
    setUnread((counts) => ({ ...counts, [data._id]: 0 }));
    onOpenChat();
  }

  return (
    <button
      type="button"
      onClick={open}
      aria-current={selected ? "true" : undefined}
      className={`flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors focus-visible:-outline-offset-2 ${
        selected ? "md:bg-primary/15" : "hover:bg-base-content/10"
      }`}
    >
      <Avatar user={data} online={isOnline} />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{data.fullname}</span>
        <span className="block truncate text-sm text-base-content/75">{data.email}</span>
      </span>
      {isOnline && <span className="sr-only">Online</span>}
      {unreadCount > 0 && (
        <span className="min-w-6 flex-none rounded-full bg-primary px-2 py-0.5 text-center text-sm font-semibold text-primary-content">
          {unreadCount}
          <span className="sr-only"> unread</span>
        </span>
      )}
    </button>
  );
};

export default User;
