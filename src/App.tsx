import { useIsMobile } from './hooks/useIsMobile';
import { Sequencer } from './components/Sequencer';
import { MobileSequencer } from './components/mobile/MobileSequencer';

function App() {
  const isMobile = useIsMobile();

  return isMobile ? <MobileSequencer /> : <Sequencer />;
}

export default App;