import { useState, useCallback } from 'react';
import { User, ViewedProfile } from '../types/user';

interface UseViewedProfilesReturn {
  viewedProfiles: ViewedProfile[];
  isViewed: (id: number) => boolean;
  markAsViewed: (user: User) => void;
  removeViewed: (id: number) => void;
  clearAll: () => void;
  totalSalaryEstimate: number;
}

export const useViewedProfiles = (): UseViewedProfilesReturn => {
  const [viewedProfiles, setViewedProfiles] = useState<ViewedProfile[]>([]);

  const isViewed = useCallback(
    (id: number) => viewedProfiles.some((p) => p.id === id),
    [viewedProfiles]
  );

  const markAsViewed = useCallback(
    (user: User) => {
      if (!isViewed(user.id)) {
        const profile: ViewedProfile = {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          image: user.image,
          company: {
            title: user.company.title,
            name: user.company.name,
          },
          viewedAt: new Date(),
        };
        setViewedProfiles((prev) => [profile, ...prev]);
      }
    },
    [isViewed]
  );

  const removeViewed = useCallback((id: number) => {
    setViewedProfiles((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setViewedProfiles([]);
  }, []);

  // Fun stat: estimate total "team salary" assuming avg $60k per profile
  const totalSalaryEstimate = viewedProfiles.length * 60000;

  return {
    viewedProfiles,
    isViewed,
    markAsViewed,
    removeViewed,
    clearAll,
    totalSalaryEstimate,
  };
};
