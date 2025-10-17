import { useState } from "react";
import IntroSplash from "@/components/IntroSplash";
import Home from "./Home";

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <IntroSplash onComplete={() => setShowSplash(false)} />;
  }

  return <Home />;
};

export default Index;
