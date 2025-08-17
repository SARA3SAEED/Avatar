import React from 'react';

interface SuggestedQuestionsProps {
  questions: string[];
  onQuestionClick: (question: string) => void;
}

const SuggestedQuestions: React.FC<SuggestedQuestionsProps> = ({ 
  questions, 
  onQuestionClick 
}) => {
  return (
    <div className="bg-black/20 backdrop-blur-sm rounded-lg p-6 border border-white/20">
      <h2 className="text-white text-xl font-semibold mb-6">
        Here are some things Talking Avatar can help you with:
      </h2>
      
      <div className="space-y-3">
        {questions.map((question, index) => (
          <button
            key={index}
            onClick={() => onQuestionClick(question)}
            className="block w-full text-left text-white/90 bg-white/10 hover:bg-white/20 
                      rounded-lg px-4 py-3 transition-all duration-200 border border-white/20 
                      hover:border-white/40 text-sm font-medium"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SuggestedQuestions;