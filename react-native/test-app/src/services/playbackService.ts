// Playback service for react-native-track-player
// This file handles background playback events
import TrackPlayer, { Event } from 'react-native-track-player';
import { useMusicStore } from '../stores/musicStore';
import { Alert } from 'react-native';

export default async function playbackService() {
  // This service needs to be registered in order for the TrackPlayer to work
  // when the app is in the background
  
  TrackPlayer.addEventListener(Event.RemotePause, () => {
    TrackPlayer.pause();
  });

  TrackPlayer.addEventListener(Event.RemotePlay, () => {
    TrackPlayer.play();
  });

  TrackPlayer.addEventListener(Event.RemoteNext, () => {
    TrackPlayer.skipToNext();
  });

  TrackPlayer.addEventListener(Event.RemotePrevious, () => {
    TrackPlayer.skipToPrevious();
  });

  TrackPlayer.addEventListener(Event.RemoteSeek, (event) => {
    TrackPlayer.seekTo(event.position);
  });

  TrackPlayer.addEventListener(Event.PlaybackQueueEnded, async (event) => {
    const trackIndex = event.track; // index of the finished track
    const queue = await TrackPlayer.getQueue(); // get full queue
  
    if (trackIndex + 1 < queue.length) {
      // Next track exists
      await TrackPlayer.skip(trackIndex + 1);
      await TrackPlayer.play();
      console.log(`▶️ Now playing: ${queue[trackIndex + 1].title}`);
    } else {
      console.log("🏁 End of queue reached");
    }
  });
  
  

  // Handle playback errors
  TrackPlayer.addEventListener(Event.PlaybackError, (event) => {
    console.error('Playback error:', event);
    Alert.alert('Playback error: Please Check your internet connection Try again Later');

  });
}

// Also export as module.exports for compatibility
module.exports = playbackService;