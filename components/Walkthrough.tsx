import React, { useState, useEffect } from 'react';
import Joyride, { CallBackProps, STATUS, Step } from 'react-joyride';

interface WalkthroughProps {
  run: boolean;
  onComplete: () => void;
}

export const Walkthrough: React.FC<WalkthroughProps> = ({ run, onComplete }) => {
  const [steps] = useState<Step[]>([
    {
      target: 'body',
      placement: 'center',
      title: 'Welcome to Lore! 📚',
      content: 'This is your AI-powered book writing assistant. Let\'s take a quick tour to see how it works.',
      disableBeacon: true,
    },
    {
      target: '.tour-new-project',
      content: 'Click here to create your first manuscript. You can start from scratch or import an existing project.',
      placement: 'bottom',
    },
    {
      target: '.tour-market-trends',
      content: 'Need inspiration? Check out the latest market trends to see what readers are looking for.',
      placement: 'bottom',
    },
    {
      target: '.tour-library',
      content: 'All your projects will appear here in your library. You can edit, delete, or create sequels from here.',
      placement: 'top',
    }
  ]);

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status } = data;
    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED];

    if (finishedStatuses.includes(status)) {
      onComplete();
    }
  };

  return (
    <Joyride
      steps={steps}
      run={run}
      continuous={true}
      showSkipButton={true}
      showProgress={true}
      styles={{
        options: {
          primaryColor: '#2563eb', // blue-600
          zIndex: 10000,
        },
        tooltipContainer: {
          textAlign: 'left'
        },
        buttonNext: {
          backgroundColor: '#2563eb',
        },
        buttonBack: {
          marginRight: 10,
        }
      }}
      callback={handleJoyrideCallback}
    />
  );
};
