import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { InviteCover } from './components/InviteCover';
import { BirthdayMain } from './components/BirthdayMain';
import { chimeEngine } from './utils/chimeEngine';

export default function App() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    chimeEngine.playCelebrationChime();
    setOpened(true);
  };

  return (
    <AnimatePresence mode="wait">
      {!opened ? (
        <motion.div
          key="cover"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45 }}
        >
          <InviteCover onOpen={handleOpen} />
        </motion.div>
      ) : (
        <motion.div
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <BirthdayMain />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
