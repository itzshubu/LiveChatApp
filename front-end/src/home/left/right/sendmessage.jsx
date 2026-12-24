import { useState } from "react";
import toast from "react-hot-toast";
import { FiSend } from "react-icons/fi";
import useSendMessage from "../../../context/useSendMessage";
import sendsound from "../../../assets/sendsound.wav";

const sendsoundplay = new Audio(sendsound);

const SendMessage = () => {
  const [message, setMessage] = useState("");
  const { loading, sendMessages } = useSendMessage();
  const canSend = message.trim() !== "" && !loading;

  async function submitform(e) {
    e.preventDefault();
    if (!canSend) return;
    sendsoundplay.play().catch(() => {}); // the browser may block sound
    if (await sendMessages(message)) setMessage("");
    else toast.error("Message not sent. Please try again.");
  }

  return (
    <form onSubmit={submitform} className="flex-none border-t border-base-300 bg-base-100 p-3">
      <div className="mx-auto flex max-w-4xl items-center gap-2 md:px-3">
        <input
          type="text"
          autoComplete="off"
          aria-label="Message"
          placeholder="Type a message"
          value={message}
          readOnly={loading}
          onChange={(e) => setMessage(e.target.value)}
          className="text-field min-w-0 flex-1"
        />
        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send message"
          className="btn btn-primary h-12 w-12 flex-none p-0 text-xl"
        >
          <FiSend />
        </button>
      </div>
    </form>
  );
};

export default SendMessage;
