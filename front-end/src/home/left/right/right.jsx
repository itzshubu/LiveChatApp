import { useContext } from "react";
import Chatuser from "./Chatuser";
import Messages from "./messages";
import SendMessage from "./sendmessage";
import { ConversationContext } from "../../../context/ConversationContext";

const Right = ({ onBack }) => {
  const { conversation } = useContext(ConversationContext);

  if (!conversation._id) {
    return (
      <div className="grid flex-1 place-items-center p-6 text-center text-base-content/75">
        Choose someone from the list to start chatting.
      </div>
    );
  }

  return (
    <>
      <Chatuser onBack={onBack} />
      <Messages />
      {/* key: a half-typed message must not follow you into another chat */}
      <SendMessage key={conversation._id} />
    </>
  );
};

export default Right;
