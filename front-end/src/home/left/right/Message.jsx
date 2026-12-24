import { useAuth } from "../../../context/AuthProviderContext";

const Message = ({ message, startsGroup }) => {
  const [authUser] = useAuth();
  const me = message.senderId === authUser.user._id;

  const time = new Date(message.createdAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className={`max-w-[85%] rounded-2xl px-4 py-2 md:max-w-[70%] ${startsGroup ? "mt-3" : "mt-1"} ${
        me
          ? "self-end rounded-br-md bg-primary text-primary-content"
          : "self-start rounded-bl-md border border-base-300 bg-base-100"
      }`}
    >
      <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{message.message}</p>
      <time
        dateTime={message.createdAt}
        className={`mt-0.5 block text-right text-xs ${me ? "text-white/85" : "text-base-content/75"}`}
      >
        {time}
      </time>
    </div>
  );
};

export default Message;
