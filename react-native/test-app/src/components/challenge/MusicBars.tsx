// components/MusicBars.tsx
import React, { useEffect, useRef } from "react";
import { Animated, View, StyleSheet, Dimensions } from "react-native";
import { THEME } from "../../constants/theme";

interface MusicBarsProps {
    isPlaying: boolean;
    barCount?: number;
    barColor?: string;
    height?: number;
    spacing?: number;
}

const MusicBars: React.FC<MusicBarsProps> = ({ 
  isPlaying, 
  barCount = 45, 
  barColor = THEME.light.colors.accent ,
  spacing = 2,

}) => {
  const animations = useRef(
    Array.from({ length: barCount }, () => new Animated.Value(0))
  ).current;
  const screenWidth = Dimensions.get("window").width;
  const barWidth = (screenWidth - spacing * (barCount - 1)) / barCount;

  // Function to animate bars
  const animateBars = () => {
    const animationsArray = animations.map((bar, i) => {
      return Animated.loop(
        Animated.sequence([
          Animated.timing(bar, {
            toValue: Math.random() * 100 + 20, // random height
            duration: 300 + Math.random() * 200,
            useNativeDriver: false,
          }),
          Animated.timing(bar, {
            toValue: 10,
            duration: 250 + Math.random() * 300,
            useNativeDriver: false,
          }),
        ])
      );
    });
    Animated.stagger(100, animationsArray).start();
  };

  useEffect(() => {
    if (isPlaying) {
      animateBars();
    } else {
      animations.forEach((bar) => bar.stopAnimation());
      animations.forEach((bar) => bar.setValue(10)); // reset height
    }
  }, [isPlaying]);

  return (
    <View style={styles.container}>
      {animations.map((bar, index) => (
        <Animated.View
          key={index}
          style={[
            styles.bar,
            {
                width: barWidth,
                height: bar,
                backgroundColor: barColor,
                borderRadius: 2,
                marginRight: index !== barCount - 1 ? spacing : 0, // even spacing
             
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    height: 90,
    justifyContent: "space-between", 
    width: "100%",
    gap: 3,
    marginEnd: 2
  },
  bar: {
    width: 4,
    borderRadius: 1,
  },
});

export default MusicBars;
