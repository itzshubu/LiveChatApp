import { useState, createContext } from "react";
export const ConversationContext = createContext();

export const ConversationContextProvider = ({children}) => {
  const[conversation , setConversation] = useState({})
  const[messages , setMessages] = useState([])
  const[unread , setUnread] = useState({}) // { userId: number of messages not opened yet }

  return <ConversationContext.Provider value={{conversation , setConversation , messages , setMessages , unread , setUnread}}>
    {children}
  </ConversationContext.Provider>;
};
