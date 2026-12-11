import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';

export interface ActionBarProps {
  /** The screen's one primary action (a `Button size="lg"`), with its error, offline note or one hint line. */
  children: ReactNode;
  /** D-04: sits above the BottomNav instead of the screen's bottom edge. */
  aboveNav?: boolean;
  className?: string;
}

/**
 * The driver screens' bottom-anchored action area (DEC-636): the single next action stays in thumb reach
 * whatever the scroll position — sticky to the bottom of the viewport (or above the BottomNav on D-04), full
 * width, on the surface colour with a top border. When the content is short it rests at the end of the screen.
 * Only the primary action and the lines that explain it live here; everything else stays in the content.
 */
export function ActionBar({ children, aboveNav, className }: ActionBarProps) {
  return (
    <div className={cx('pt-actionbar', aboveNav && 'pt-actionbar--nav', className)} data-action-bar>
      {children}
    </div>
  );
}
