import { useCallback, useState } from "react";
import Left from "./left/left";
import Right from "./left/right/right";
import useGetSocketMessage from "../context/useGetSocketMessage";

// Wide screens show the list and the chat side by side.
// Phones show one at a time: the list first, then the chat you tap.
const Home = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const isChatVisible = useCallback(
    () => chatOpen || window.matchMedia("(min-width: 768px)").matches, // Tailwind's md
    [chatOpen]
  );
  useGetSocketMessage(isChatVisible);

  return (
    <div className="flex h-dvh overflow-hidden">
      <div
        className={`${chatOpen ? "hidden" : "flex"} w-full min-w-0 flex-col border-base-300 bg-base-100 md:flex md:border-r md:w-80 md:flex-none lg:w-96`}
      >
        <Left onOpenChat={() => setChatOpen(true)} />
      </div>
      <div className={`${chatOpen ? "flex" : "hidden"} min-w-0 flex-1 flex-col md:flex`}>
        <Right onBack={() => setChatOpen(false)} />
      </div>
    </div>
  );
};

export default Home;
