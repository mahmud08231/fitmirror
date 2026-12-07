import { AnimatePresence as MotionAnimatePresence } from 'framer-motion';
import type { ReactElement, ReactNode } from 'react';

type PresenceProps = {
  children?: ReactNode;
  initial?: boolean;
  mode?: 'sync' | 'wait' | 'popLayout';
};

const CompatiblePresence = MotionAnimatePresence as unknown as (props: PresenceProps) => ReactElement;

export function AnimatePresence(props: PresenceProps) {
  return <CompatiblePresence {...props} />;
}
