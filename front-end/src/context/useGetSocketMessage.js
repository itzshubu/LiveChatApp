import { useEffect, useContext } from "react";
import { useSoketHook } from "./SocketContext";
import { ConversationContext } from "./ConversationContext";
import sound from "../assets/sound.mp3"

const receivesound = new Audio(sound)

// Call this once, from a component that is always on screen after login,
// so messages are received even when no chat is open.
// isChatVisible: tells whether the open chat is on screen (on phones the list can cover it).
const useGetSocketMessage = (isChatVisible) => {
    const { socket } = useSoketHook()
    const { conversation, setMessages, setUnread } = useContext(ConversationContext)

    useEffect(() => {
        if (!socket) return

        const receive = (newMessage) => {
            const { senderId } = newMessage
            const isOpenChat = senderId === conversation._id

            if (isOpenChat) {
                setMessages((messages) => [...messages, newMessage])
            }
            if (!isOpenChat || !isChatVisible()) {
                setUnread((unread) => ({ ...unread, [senderId]: (unread[senderId] || 0) + 1 }))
            }
            receivesound.play().catch(() => {}) // the browser may block sound
        }

        socket.on("newMessage", receive)
        return () => socket.off("newMessage", receive)
    }, [socket, conversation._id, isChatVisible, setMessages, setUnread])
}

export default useGetSocketMessage
