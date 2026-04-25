import React, { useState } from 'react';
import { BookOpen, Sparkles, Image as ImageIcon, FileText, Download, ChevronRight, Check } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Welcome to Lore",
      description: "Your personal AI-powered book writing assistant. Let's take a quick tour of how to create your first masterpiece.",
      icon: <BookOpen className="w-12 h-12 text-blue-600" />
    },
    {
      title: "1. Create a Project",
      description: "Start by creating a new project. Give it a title and provide some context or source materials to guide the AI.",
      icon: <FileText className="w-12 h-12 text-blue-600" />
    },
    {
      title: "2. Generate an Outline",
      description: "Lore will analyze your instructions and generate a comprehensive chapter-by-chapter outline. You can edit this outline before generating the full text.",
      icon: <Sparkles className="w-12 h-12 text-blue-600" />
    },
    {
      title: "3. Write & Polish",
      description: "Generate the full manuscript chapter by chapter. Use the built-in editor to polish the text, rewrite sections, or add your own personal touch.",
      icon: <BookOpen className="w-12 h-12 text-blue-600" />
    },
    {
      title: "4. Add Illustrations",
      description: "Bring your story to life by generating a beautiful cover image and unique illustrations for each chapter using Imagen 3.",
      icon: <ImageIcon className="w-12 h-12 text-blue-600" />
    },
    {
      title: "5. Export & Share",
      description: "When your book is ready, export it as a beautifully formatted PDF, a Google Doc, or listen to it using the built-in audiobook narrator.",
      icon: <Download className="w-12 h-12 text-blue-600" />
    }
  ];

  const currentStep = steps[step];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col animate-in slide-in-from-bottom-8 duration-500">
        
        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-slate-100 flex">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-full flex-1 transition-colors duration-300 ${i <= step ? 'bg-blue-600' : 'bg-transparent'}`}
            />
          ))}
        </div>

        <div className="p-8 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6">
            {currentStep.icon}
          </div>
          
          <h2 className="text-2xl font-serif font-bold text-slate-900 mb-4">
            {currentStep.title}
          </h2>
          
          <p className="text-slate-600 leading-relaxed mb-8 min-h-[80px]">
            {currentStep.description}
          </p>

          <div className="flex items-center justify-between w-full mt-4">
            <button 
              onClick={onComplete}
              className="text-slate-500 hover:text-slate-700 font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Skip Tour
            </button>
            
            <button 
              onClick={() => {
                if (step < steps.length - 1) {
                  setStep(step + 1);
                } else {
                  onComplete();
                }
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20"
            >
              {step < steps.length - 1 ? (
                <>Next <ChevronRight size={18} /></>
              ) : (
                <>Get Started <Check size={18} /></>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
