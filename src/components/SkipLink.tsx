import type { MouseEvent } from 'react';
import { navigation } from '../content';

export function SkipLink() {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById('content');
    if (target) {
      target.focus();
      target.scrollIntoView();
    }
  };

  return (
    <a href="#content" className="skip-link" onClick={handleClick}>
      {navigation.skipToContent}
    </a>
  );
}
