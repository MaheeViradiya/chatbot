import { useState, useRef, useEffect } from "react";
import ChatbotIcon from "./components/ChatbotIcon";
import ChatForm from "./components/ChatForm";
import ChatMessage from "./components/ChatMessage";


const App = () => {

  const [chatHistory, setChatHistory] = useState([]);
  const [showChatbot, setShowChatbot] = useState(false);
  const chatBodyRef = useRef();
  //
  const isRequestInProgress = useRef(false);

  const generateBotResponse = async (history) => {

    //
    if (!history.length) return;
    // if (!Array.isArray(history)) return;

    if (isRequestInProgress.current) return;
    isRequestInProgress.current = true;


    //help function to update chat history
    const updateHistory = (text, isError = false) => {
      setChatHistory(prev => [...prev.filter(msg => msg.text !== "Thinking..."), { role: "model", text, isError }]);
    };

    //format caht history for api request
    history = history.map(({ role, text }) => ({ role, parts: [{ text }] }));
    await new Promise(resolve => setTimeout(resolve, 2000));

    // try {
    const requestOptions = { //
      //await fetch(import.meta.env.VITE_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        //
        // "x-goog-api-key": import.meta.env.VITE_API_KEY
      },
      body: JSON.stringify({ contents: history })
    };

    try {
      //make api call to get bot's response
      const response = await fetch("http://localhost:5000/chat", requestOptions);

      // 
      if (response.status === 429) {
        updateHistory("too many request");
        return;
      }
      const data = await response.json();
      if (!response.ok) throw new Error(data.error.message || "Something went wrong");

      //
      if (
        !data ||
        !data.candidates ||
        !data.candidates.length ||
        !data.candidates[0].content ||
        !data.candidates[0].content.parts ||
        !data.candidates[0].content.parts.length
      ) {
        updateHistory("⚠️ Sorry, I couldn't generate a response. Please try again.");
        return;
      }

      //clean and update chat history with bot's response
      const apiResponseText = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, "$1").trim();
      updateHistory(apiResponseText);
    } catch (error) {
      updateHistory(error.message, true);
      //
      // updateHistory("error");
    }//
    finally {
      isRequestInProgress.current = false
    }
  };

  //for auto scroll
  useEffect(() => {
    chatBodyRef.current.scrollTo({ top: chatBodyRef.current.scrollHeight, behavior: "smooth" });
  }, [chatHistory]);

  return (
    <div className={`container ${showChatbot ? 'show-chatbot' : ""}`}>
      <button onClick={() => setShowChatbot((prev) => !prev)} id="chatbot-toggler">
        <span className="material-symbols-rounded">mode_comment</span>
        <span className="material-symbols-rounded">close</span>
      </button>
      <div className="chatbot-popup">

        {/* Chatbot Header */}

        <div className="chat-header">
          <div className="header-info">
            <ChatbotIcon />
            <h2 className="logo-text">Chatbot</h2>
          </div>
          <button onClick={() => setShowChatbot((prev) => !prev)} className="material-symbols-rounded">keyboard_arrow_down</button>
        </div>

        {/* Chatbot Body */}

        <div ref={chatBodyRef} className="chat-body">
          <div className="message bot-message">
            <ChatbotIcon />
            <p className="message-text">
              Hey there  <br /> How can I help You Today?
            </p>
          </div>

          {/* render the chat history dynamically */}
          {chatHistory.map((chat, index) => (<ChatMessage key={index} chat={chat} />))}
        </div>


        {/* Chatbot Footer */}
        <div className="chat-footer">
          <ChatForm chatHistory={chatHistory} setChatHistory={setChatHistory} generateBotResponse={generateBotResponse} />
        </div>
      </div>
    </div>
  )
};

export default App;