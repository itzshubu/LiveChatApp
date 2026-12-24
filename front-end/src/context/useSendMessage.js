import axios from "axios"
import { useContext, useState } from 'react'
import { ConversationContext } from "./ConversationContext"

const useSendMessage = () => {
    const [loading, setLoading] = useState(false)
    const { conversation, setMessages } = useContext(ConversationContext)

    // resolves to true when the message was sent, false when it failed
    const sendMessages = async (message) => {
        try {
            setLoading(true)
            const response = await axios.post(`/api/message/send/${conversation._id}`, {
                message
            })
            setMessages((messages) => [...messages, response.data.newMessage])
            return true
        } catch (error) {
            console.log("error in send messages", error)
            return false
        } finally {
            setLoading(false)
        }
    }

    return { loading, sendMessages }
}


export default useSendMessage
