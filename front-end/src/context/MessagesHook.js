import { useState, useContext, useEffect } from "react";
import { ConversationContext } from "./ConversationContext";

const useGetmessages = () => {
    const [loading, setLoading] = useState(false)
    const [failed, setFailed] = useState(false)
    const { conversation, setMessages, messages } = useContext(ConversationContext)

    useEffect(() => {
        // set when another chat is opened, so a slow answer for this one is dropped
        let ignore = false

        const getmessages = async () => {
            if (conversation && conversation._id) {
                try {
                    setLoading(true)
                    setFailed(false)
                    const res = await fetch(`/api/message/get/${conversation._id}`)
                    if (!res.ok) throw new Error(`status ${res.status}`)
                    const data = await res.json()
                    if (!ignore) setMessages(data)
                } catch (error) {
                    console.log("Error in getting messages", error)
                    if (!ignore) setFailed(true)
                } finally {
                    if (!ignore) setLoading(false)
                }
            }
        }
        getmessages()

        return () => { ignore = true }
    }, [conversation, setMessages])

    // only messages of the open chat, never of the one that was open before
    const chatMessages = messages.filter(({ senderId, receiverId }) =>
        senderId === conversation._id || receiverId === conversation._id)

    return { loading, failed, messages: chatMessages }
}

export default useGetmessages
