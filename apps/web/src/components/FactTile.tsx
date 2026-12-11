import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { Icon } from './Icon';

export interface FactTileProps {
  icon: LucideIcon;
  /** The whole sentence of the fact («خانة المفتاح: لوحة 1 · 12»); isolated values (`<Ltr>`) show in Mono. */
  children: ReactNode;
  /** `now`: the fact the current step needs, large and high-contrast; `plain`: a secondary fact. */
  tone?: 'now' | 'plain';
  className?: string;
}

/**
 * One operational fact of the current step in glanceable type (DEC-637): where the key is, where the car is,
 * what to do at this step. Icon + the fact's own sentence (02 copy unchanged), `text-xl`/700 for `now`, the
 * isolated values (slot, spot) in IBM Plex Mono. Never a status by colour alone (03 §1.3): the text says it.
 */
export function FactTile({ icon, children, tone = 'now', className }: FactTileProps) {
  return (
    <p className={cx('pt-fact', `pt-fact--${tone}`, className)}>
      <span className="pt-fact__icon">
        <Icon icon={icon} size={tone === 'now' ? 24 : 20} />
      </span>
      <span className="pt-fact__text">{children}</span>
    </p>
  );
}
