import { Fragment, useEffect, useRef } from "react";
import Message from "./Message";
import useGetmessages from "../../../context/MessagesHook";

const dayLabel = (value) => {
  const date = new Date(value);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString([], { day: "numeric", month: "long", year: "numeric" });
};

const Messages = () => {
  const { loading, failed, messages } = useGetmessages();
  const listRef = useRef();
  const newestId = messages[messages.length - 1]?._id;

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [newestId, loading]);

  let note = "";
  if (loading) note = "Loading messages...";
  else if (failed) note = "Couldn't load this chat. Refresh the page to try again.";
  else if (messages.length === 0) note = "No messages yet. Say hello.";

  return (
    <div ref={listRef} className="scroll-thin min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
      {note ? (
        <p role="status" className="grid h-full place-items-center p-6 text-center text-base-content/75">
          {note}
        </p>
      ) : (
        <div className="mx-auto flex max-w-4xl flex-col px-4 py-5 md:px-6">
          {messages.map((item, index) => {
            const day = dayLabel(item.createdAt);
            const previous = messages[index - 1];
            const newDay = !previous || dayLabel(previous.createdAt) !== day;
            return (
              <Fragment key={item._id}>
                {newDay && (
                  <p className="my-4 text-center text-sm text-base-content/75">{day}</p>
                )}
                <Message
                  message={item}
                  startsGroup={newDay || previous.senderId !== item.senderId}
                />
              </Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Messages;
