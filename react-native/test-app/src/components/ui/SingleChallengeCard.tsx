import React, { useState } from "react";
import { SingleChallengeCardProps } from "../../types"; 
import { ChallengeCardModern } from "../challenge/ChallengeCardModern";

const SingleChallengeCard: React.FC<SingleChallengeCardProps> = ({
    challenges,
    currentTrack,
    isPlaying,
    onPlay,
  }) => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
  
    const handleNext = () => {
      setCurrentIndex((prev) => (prev + 1) % challenges.length);
      onPlay(challenges[(currentIndex + 1) % challenges.length]);
    };
  
    const handlePrev = () => {
      setCurrentIndex((prev) =>
        prev === 0 ? challenges.length - 1 : prev - 1
      );
      onPlay(
        challenges[
          currentIndex === 0 ? challenges.length - 1 : currentIndex - 1
        ]
      );
    };
  
    const currentChallenge = challenges[currentIndex];
  
    if (!currentChallenge) return null;
  
    return (
      <ChallengeCardModern
        challenge={currentChallenge}
        onPlay={onPlay}
        onNext={handleNext}
        onPrev={handlePrev}
        isCurrentTrack={currentTrack?.id === currentChallenge.id}
        isPlaying={isPlaying}
      />
    );
  };
  export default SingleChallengeCard;