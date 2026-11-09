import { useIsMobile } from '../shared/hooks/useIsMobile';
import { Sequencer } from '../features/sequencer/components/Sequencer';
import { MobileSequencer } from '../features/mobile/components/MobileSequencer';

function App() {
  const isMobile = useIsMobile();

  return isMobile ? <MobileSequencer /> : <Sequencer />;
}

export default App;
