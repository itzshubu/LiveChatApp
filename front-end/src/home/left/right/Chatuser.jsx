import { useContext } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { ConversationContext } from "../../../context/ConversationContext";
import { useSoketHook } from "../../../context/SocketContext";
import Avatar from "../../../components/Avatar";

const Chatuser = ({ onBack }) => {
  const { conversation } = useContext(ConversationContext);
  const isOnline = useSoketHook().onlineUsers.includes(conversation._id);

  return (
    <header className="flex h-16 flex-none items-center gap-3 border-b border-base-300 bg-base-100 px-2 md:px-5">
      <button type="button" onClick={onBack} aria-label="Back to people" className="icon-button md:hidden">
        <FiArrowLeft />
      </button>
      <Avatar user={conversation} online={isOnline} />
      <div className="min-w-0">
        <h1 className="truncate font-semibold leading-tight">{conversation.fullname}</h1>
        <p className="text-sm text-base-content/75">{isOnline ? "Online" : "Offline"}</p>
      </div>
    </header>
  );
};

export default Chatuser;
