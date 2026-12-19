import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Compegence Posts` : 'Compegence Posts';
  }, [title]);
}
