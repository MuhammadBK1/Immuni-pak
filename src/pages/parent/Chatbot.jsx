import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

function Chatbot() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm the ImmuniTrack Assistant. How can I help you today?",
      sender: 'bot',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showQuickQuestions, setShowQuickQuestions] = useState(true);
  const messagesEndRef = useRef(null);

  const getQuickQuestions = (lastBotMessage) => {
    const lowerMessage = lastBotMessage?.toLowerCase() || '';
    
    // Context-aware questions based on the last bot message
    if (lowerMessage.includes('schedule') || lowerMessage.includes('dose') || lowerMessage.includes('weeks')) {
      return [
        "What are the side effects of polio vaccine?",
        "Where can I find vaccination centers?",
        "Can I delay my child's vaccination?",
        "What should I do if I missed a vaccination?",
      ];
    } else if (lowerMessage.includes('safe') || lowerMessage.includes('side effect')) {
      return [
        "What is the polio vaccination schedule?",
        "Where can I find vaccination centers?",
        "What is the difference between OPV and IPV?",
        "When should my child get the next polio dose?",
      ];
    } else if (lowerMessage.includes('center') || lowerMessage.includes('location')) {
      return [
        "What is the polio vaccination schedule?",
        "Are polio vaccines safe?",
        "What are the side effects of polio vaccine?",
        "When should my child get the next polio dose?",
      ];
    } else if (lowerMessage.includes('opv') || lowerMessage.includes('ipv')) {
      return [
        "What is the polio vaccination schedule?",
        "Are polio vaccines safe?",
        "Where can I find vaccination centers?",
        "What are the side effects of polio vaccine?",
      ];
    } else if (lowerMessage.includes('delay') || lowerMessage.includes('missed')) {
      return [
        "What is the polio vaccination schedule?",
        "Where can I find vaccination centers?",
        "Are polio vaccines safe?",
        "When should my child get the next polio dose?",
      ];
    } else {
      // Default questions for initial greeting or general queries
      return [
        "What is the polio vaccination schedule?",
        "Are polio vaccines safe?",
        "Where can I find vaccination centers?",
        "What are the side effects of polio vaccine?",
        "When should my child get the next polio dose?",
        "What is the difference between OPV and IPV?",
      ];
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSend = (question = null) => {
    const questionText = question || inputValue;
    if (!questionText.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: questionText,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setShowQuickQuestions(false);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: generateBotResponse(questionText),
        sender: 'bot',
      };
      setMessages((prev) => [...prev, botResponse]);
      // Show quick questions after bot responds
      setShowQuickQuestions(true);
    }, 1000);
  };

  const handleQuickQuestion = (question) => {
    handleSend(question);
  };

  const generateBotResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    
    if (lowerInput.includes('polio') && (lowerInput.includes('schedule') || lowerInput.includes('when'))) {
      return "The polio vaccination schedule in Pakistan follows the EPI (Expanded Program on Immunization) schedule:\n\n• Birth: OPV (Oral Polio Vaccine) - Dose 0\n• 6 weeks: OPV - Dose 1\n• 10 weeks: OPV - Dose 2\n• 14 weeks: OPV - Dose 3\n\nYou can check your child's complete vaccination history in the 'Vaccination History' section to see which doses have been completed.";
    } else if (lowerInput.includes('schedule') || lowerInput.includes('when')) {
      return "The vaccination schedule depends on your child's age. For polio, doses are given at birth, 6 weeks, 10 weeks, and 14 weeks. You can check your child's complete vaccination history in the Vaccination History section.";
    } else if (lowerInput.includes('safe') || lowerInput.includes('safety')) {
      return "Polio vaccines are very safe and have been used worldwide for decades. Common side effects are usually mild, such as:\n\n• Slight fever\n• Fussiness or irritability\n• Redness or swelling at injection site (for IPV)\n\nSerious side effects are extremely rare. The benefits of vaccination far outweigh the risks. If you have concerns, please consult with a healthcare provider.";
    } else if (lowerInput.includes('side effect')) {
      return "Polio vaccines are very safe. Common side effects are usually mild, such as slight fever or fussiness. Serious side effects are extremely rare. If you have concerns, please consult with a healthcare provider.";
    } else if (lowerInput.includes('center') || lowerInput.includes('location') || lowerInput.includes('where')) {
      return "You can find nearby vaccination centers in the 'Centers Nearby' section. The map will show you all available centers in your area with their addresses and contact information. You can also get directions to any center directly from the app.";
    } else if (lowerInput.includes('opv') && lowerInput.includes('ipv')) {
      return "OPV (Oral Polio Vaccine) and IPV (Inactivated Polio Vaccine) are two types of polio vaccines:\n\n• OPV: Given orally (drops), contains weakened live virus, provides intestinal immunity, used in routine immunization in Pakistan\n• IPV: Given by injection, contains inactivated (killed) virus, provides blood immunity, often used in combination schedules\n\nBoth are effective at preventing polio. In Pakistan, OPV is the standard vaccine used in the routine immunization schedule.";
    } else if (lowerInput.includes('delay') || lowerInput.includes('postpone')) {
      return "It's best to follow the recommended vaccination schedule, but if you need to delay a vaccination, it's generally safe to do so. However, delaying vaccinations increases the risk of your child contracting preventable diseases. If you must delay, try to reschedule as soon as possible. Contact your healthcare provider to discuss the best approach for your child.";
    } else if (lowerInput.includes('missed') || lowerInput.includes('forgot')) {
      return "If you've missed a vaccination, don't worry! You can catch up on missed doses. Here's what to do:\n\n1. Check your child's vaccination history in the 'Vaccination History' section\n2. Contact your nearest vaccination center (see 'Centers Nearby')\n3. Schedule a catch-up vaccination appointment\n4. The healthcare provider will determine the appropriate catch-up schedule\n\nIt's never too late to protect your child. Contact a healthcare provider as soon as possible.";
    } else if (lowerInput.includes('next') && (lowerInput.includes('dose') || lowerInput.includes('vaccination'))) {
      return "To find out when your child's next vaccination is due, please check the 'Vaccination History' section. It will show you:\n\n• Completed vaccinations\n• Upcoming vaccinations with due dates\n• The next dose number and when it's scheduled\n\nIf you don't see upcoming vaccinations listed, contact your healthcare provider to schedule the next dose according to the EPI schedule.";
    } else if (lowerInput.includes('polio') || lowerInput.includes('vaccine')) {
      return "Polio vaccines are typically given at birth, 6 weeks, 10 weeks, and 14 weeks. The OPV (Oral Polio Vaccine) is the standard vaccine used in Pakistan. Would you like to know more about the vaccination schedule?";
    } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
      return "Hello! I'm here to help you with any questions about vaccinations, schedules, or health information. What would you like to know?";
    } else {
      return "I'm here to help with vaccination-related questions. You can ask me about polio vaccines, vaccination schedules, nearby centers, or any health concerns. How can I assist you?";
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chatbot-page">
      <div className="page-header">
        <div className="page-title">
          <span className="title-icon">💬</span>
          <h1>AI Health Assistant</h1>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="chatbot-content">
        <div className="chatbot-banner">
          <h2>ImmuniTrack Assistant</h2>
        </div>

        <div className="messages-container">
          {messages.map((message, index) => (
            <div key={message.id}>
              <div
                className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
              >
                <div className="message-bubble">
                  <p>{message.text}</p>
                </div>
              </div>
              
              {/* Show quick questions after each bot message */}
              {message.sender === 'bot' && showQuickQuestions && index === messages.length - 1 && (
                <div className="quick-questions-section">
                  <p className="quick-questions-label">You might also ask:</p>
                  <div className="quick-questions-grid">
                    {getQuickQuestions(message.text).map((question, qIndex) => (
                      <button
                        key={qIndex}
                        className="quick-question-button"
                        onClick={() => handleQuickQuestion(question)}
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          
          <div ref={messagesEndRef} />
        </div>

        <div className="chatbot-input-container">
          <input
            type="text"
            className="chatbot-input"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="send-button" onClick={handleSend}>
            <span className="send-icon">✈</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;

