import React, { useRef } from 'react'

function ChatForm({ chatHistory, setChatHistory, generateBotResponse }) {//props is off inside eslint.config.js

    const inputRef = useRef();

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const userMessage = inputRef.current.value.trim();
        if (!userMessage) return;

        inputRef.current.value = ""

        // //Update chat history with user's messaage
        // setChatHistory(history => [...history, { role: "user", text: userMessage }]);

        // // messaage delay 600ms before
        // setTimeout(() => {
        //     // messaage that bot is thinking
        //     setChatHistory(history => [...history, { role: "model", text: "Thinking..." }])

        //     // call function to generate bot's response
        //     generateBotResponse([...chatHistory, { role: "user", text: userMessage }])
        // }, 600);


        const history = [...chatHistory,
            {role: "user", text: userMessage},
            {role: "model", text: "Thinking..."}
        ];

        setChatHistory(history);

        generateBotResponse(history);
    };

    return (
        <form className="chat-form" onSubmit={handleFormSubmit}>
            <input ref={inputRef} type="text" placeholder="Message..." className="message-input" required />
            <button className="material-symbols-rounded">arrow_upward</button>
        </form>
    )
}

export default ChatForm;
