import { useState, useEffect, useRef, useCallback } from 'react';

export default function useVirtualScroll({ itemHeight, fetchMore, totalCount }) {
  const containerRef = useRef(null);
  const [visibleStart, setVisibleStart] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);

  const onScroll = useCallback(() => {
    if (!containerRef.current) return;
    const scrollTop = containerRef.current.scrollTop;
    const height = containerRef.current.clientHeight;
    const start = Math.floor(scrollTop / itemHeight);
    const count = Math.ceil(height / itemHeight) + 1;
    setVisibleStart(start);
    setVisibleCount(count);

    // Cuando lleguemos al final, pedir más
    const scrollHeight = containerRef.current.scrollHeight;
    if (scrollTop + height >= scrollHeight - 50) {
      // solicitamos más items
      fetchMore();
    }
  }, [itemHeight, fetchMore]);

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.addEventListener('scroll', onScroll);
      // inicializar conteo visible
      onScroll();
      return () => {
        el.removeEventListener('scroll', onScroll);
      };
    }
  }, [onScroll]);

  return {
    containerRef,
    visibleStart,
    visibleCount
  };
}
