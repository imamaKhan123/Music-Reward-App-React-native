// Home screen - Challenge list (Expo Router)
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, useColorScheme } from 'react-native';
import { router } from 'expo-router';
import { ChallengeCard } from '../../components/challenge/ChallengeCard';
import { useMusicPlayer } from '../../hooks/useMusicPlayer';
import { useMusicStore, selectChallenges, } from '../../stores/musicStore';
import { THEME } from '../../constants/theme';
import type { MusicChallenge } from '../../types';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SingleChallengeCard from '../../components/ui/SingleChallengeCard';
const VIEW_MODE_KEY = 'viewModePreference';

export default function HomeScreen() {
  const [viewMode, setViewMode] = useState<'list' | 'card'>('list');
  const [loadingTrackId, setLoadingTrackId] = useState<string | null>(null);
  const challenges = useMusicStore(selectChallenges);
  const { currentTrack, setCurrentTrack, isPlaying,setCurrentPosition } = useMusicStore();
  const { pause,play,resume,seekTo } = useMusicPlayer();
  const setSelectedChallenge = useMusicStore(state => state.setSelectedChallenge);

 
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? THEME.dark : THEME.light;
  const styles = getStyles(theme);
  // 🔹 Load last saved view preference
  useEffect(() => {
    (async () => {
      try {
        const savedMode = await AsyncStorage.getItem(VIEW_MODE_KEY);
        if (savedMode === 'card' || savedMode === 'list') {
          setViewMode(savedMode);
        }
      } catch (err) {
        console.warn('Failed to load view preference:', err);
      }
    })();
  }, []);

  // 🔹 Save view mode on change
  const handleToggleView = async (mode: 'list' | 'card') => {
    try {
      setViewMode(mode);
      await AsyncStorage.setItem(VIEW_MODE_KEY, mode);
    } catch (err) {
      console.warn('Failed to save view preference:', err);
    }
  };
  // Open challenge detail modal
  const handleShowChallengeDetail = (challenge: MusicChallenge)=> {
      //  Save in Zustand
      setSelectedChallenge(challenge);
      router.push('/(modals)/challengeDetail');
  };

  const handlePlay = async (challenge: MusicChallenge) => {
    try {
      console.log((currentTrack?.id ?? "no-currentTrack") + " and " + challenge.id);

      setLoadingTrackId(challenge.id);
    
       // no track selected yet
      if(currentTrack === null){
        setCurrentTrack(challenge)
        play(challenge)
        router.push('/(modals)/player');
        return;
      }
        //same track do nothing
        else if (currentTrack?.id === challenge.id ) {
          if(!isPlaying){
            resume();
          }
        router.push('/(modals)/player');
        return;
      }
      
      // select different track
      else if(currentTrack?.id !== challenge.id) {
       if(isPlaying){
        pause();
       }
        
        //check for different tracks
        if(currentTrack?.id !== challenge.id ){
          const savedChallenge = useMusicStore.getState().challenges.find(c => c.id === challenge.id);
          const savedProgress = savedChallenge?.progress ?? 0;
          const savedPosition = (savedProgress / 100) * challenge.duration;
      
          // check for progress
          if (savedPosition > 0) {
            setCurrentTrack(challenge);
            seekTo(savedPosition);
            setCurrentPosition(savedPosition);
          //  console.log("Resuming new track from stored progress:", savedPosition);
          //  resume();
            router.push('/(modals)/player');
            return;
          }
          //new different track case
          else{
            setCurrentTrack(challenge);
            console.log("New"+savedPosition);
            play(challenge);
           router.push('/(modals)/player');
          }
        }
       
      }
    } catch (error) {
      console.error('Failed to play challenge:', error);
    } finally{
      setLoadingTrackId(null);
    }
  };
  const handlePlay2 = async (challenge: MusicChallenge) => {
    try {
      console.log((currentTrack?.id ?? "no-currentTrack") + " and " + challenge.id);
      setLoadingTrackId(challenge.id);
      //same track
      if(isPlaying && currentTrack?.id === challenge.id){
        pause();
        return;
       } //same track
      else if(!isPlaying && currentTrack?.id === challenge.id){
        resume();
       } //different on next or previous track
       else if(currentTrack?.id !== challenge.id){
              // no track selected yet
              if(currentTrack === null){
                setCurrentTrack(challenge)
                play(challenge);
                return;
              }
                // selected different track
              else if(currentTrack?.id !== challenge.id) {
                console.log("here"+isPlaying)
                //check for different tracks
                if(currentTrack?.id !== challenge.id ){
                  const savedChallenge = useMusicStore.getState().challenges.find(c => c.id === challenge.id);
                  const savedProgress = savedChallenge?.progress ?? 0;
                  const savedPosition = (savedProgress / 100) * challenge.duration;
              
                  // check for progress
                  if (savedPosition > 0) {
                    setCurrentTrack(challenge);
                    seekTo(savedPosition);
                    setCurrentPosition(savedPosition);
                    console.log("Resuming new track from stored progress:", savedPosition);
                    resume();
                    return;
                  }
                  //new different track case
                  else{
                    setCurrentTrack(challenge);
                    console.log("New"+savedPosition);
                    play(challenge);
                  }
                }
            
          }


       }
     
    
     
      
      
    } catch (error) {
      console.error('Failed to play challenge:', error);
    } finally{
      setLoadingTrackId(null);
    }
  };
  
const renderChallenge = ({ item }: { item: MusicChallenge }) => (
   
      <ChallengeCard
        challenge={item}
        onPlay={handlePlay}
        onShowDetails={handleShowChallengeDetail}
        isCurrentTrack={currentTrack?.id === item.id}
        isPlaying={isPlaying}
        loading={loadingTrackId === item.id}
      />
   
);

  return (
    <View style={styles.container}>
          <Text style={styles.header}>Music Challenges</Text>
          <Text style={styles.subtitle}>
            Complete listening challenges to earn points and unlock achievements
          </Text>
        
          <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'list' && styles.activeButton]}
            onPress={() => handleToggleView('list')}
          >
            <Ionicons name="list" size={20} color="#fff" />
            <Text style={styles.toggleText}>List View</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'card' && styles.activeButton]}
            onPress={() => handleToggleView('card')}
          >
            <Ionicons name="albums" size={20} color="#fff" />
            <Text style={styles.toggleText}>Card View</Text>
          </TouchableOpacity>
        </View>
     
          {viewMode === 'list' ? (
            <FlatList
              data={challenges}
              renderItem={renderChallenge}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <SingleChallengeCard
              challenges={challenges}
              currentTrack={currentTrack}
              isPlaying={isPlaying}
              onPlay={handlePlay2}
            />
          )}
  

    </View>
  );
}

const getStyles = (theme: typeof THEME.light | typeof THEME.dark) =>
  StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.lg,
  },
  header: {
    fontSize: theme.fonts.sizes.xxl,
    fontWeight: 'bold',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: theme.fonts.sizes.sm,
    color: theme.colors.text.unique,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  listContainer: {
    paddingBottom: theme.spacing.xl,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 6,
  },
  toggleText: {
    color: theme.colors.primary,
    marginLeft: 6,
    fontSize: 14,
  },
  activeButton: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    color: theme.colors.text.tertiary
  },
});