import { useCallback, useEffect, useRef, useState } from "react";
import { PointsCounterConfig, UsePointsCounterReturn } from "../types";
import { useProgress } from "react-native-track-player";
import { selectCurrentTrack, useMusicStore } from "../stores/musicStore";

export const usePointsCounter = (): UsePointsCounterReturn => {
    const [currentPoints, setCurrentPoints] = useState(0)
    const currentTrack = useMusicStore(selectCurrentTrack);;
    const [pointsEarned, setPointsEarned] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const [config, setConfig] = useState<PointsCounterConfig | null>(null);
    const intervalRef = useRef<string  | null>(null);
    const myProgress = useProgress();

    useEffect(() => {
      if (currentTrack && currentTrack.id !== intervalRef.current) {
        intervalRef.current = currentTrack.id;
        setConfig({
          challengeId: currentTrack.id,
          totalPoints: currentTrack.points,
          durationSeconds: currentTrack.duration,
        });
        setIsActive(true);
        setPointsEarned(0);
        setCurrentPoints(0);
      }
    }, [currentTrack]);
      // Calculate points based on progress
      useEffect(() => {
        if (!isActive || !config) return;
        const duration = myProgress.duration || 0;
        const position = myProgress.position || 0;
        const pctRaw = duration > 0 ? (position / duration) * 100 : 0;
        const pct = Math.max(0, Math.min(100, pctRaw));
        // Avoid off-by-one at the end due to floating imprecision or slight underflow of position
        const nearEnd = duration > 0 && (pct >= 99.9 || (duration - position) <= 0.5);
        const earned = nearEnd
          ? config.totalPoints
          : Math.floor((pct / 100) * config.totalPoints);
        setCurrentPoints(pct);
        setPointsEarned(Math.min(config.totalPoints, earned));
      }, [myProgress.position, myProgress.duration, isActive, config]);
    
      
    const startCounting = useCallback((newConfig: PointsCounterConfig) => {
      setConfig(newConfig);
      setIsActive(true);
      setCurrentPoints(0);
      setPointsEarned(0);
    }, []);
    
    const stopCounting = useCallback(() => {
      setIsActive(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }, []);
     // Reset points manually
    const resetPoints = useCallback(() => {
        setCurrentPoints(0);
        setPointsEarned(0);
    }, []);
    
  
    return {
      currentPoints,
      pointsEarned,
      progress: config ? (myProgress.position / myProgress.duration) * 100 : 0,
      isActive,
      startCounting,
      stopCounting,
      resetPoints,
      resetProgress: () => {
        setCurrentPoints(0);
        setPointsEarned(0);
      },
    };
  };