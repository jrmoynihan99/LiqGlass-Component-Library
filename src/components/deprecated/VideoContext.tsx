import React, { createContext, useContext } from "react";

interface VideoContextType {
  videoRef: React.RefObject<HTMLVideoElement | null> | null;
}

const VideoContext = createContext<VideoContextType>({ videoRef: null });

export const VideoProvider: React.FC<{
  children: React.ReactNode;
  videoRef: React.RefObject<HTMLVideoElement | null>;
}> = ({ children, videoRef }) => {
  return (
    <VideoContext.Provider value={{ videoRef }}>
      {children}
    </VideoContext.Provider>
  );
};

export const useVideo = () => {
  const context = useContext(VideoContext);
  if (!context) {
    throw new Error("useVideo must be used within VideoProvider");
  }
  return context;
};
