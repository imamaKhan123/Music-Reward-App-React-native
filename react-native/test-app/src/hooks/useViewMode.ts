import { useMiscStore } from '../stores/miscStore'

export const useViewMode = () => {
  const viewMode = useMiscStore((state) => state.viewMode);
  const toggleViewMode = useMiscStore((state) => state.toggleViewMode);
  const setViewMode = useMiscStore((state) => state.setViewMode);


  return { viewMode,setViewMode, toggleViewMode };
};
