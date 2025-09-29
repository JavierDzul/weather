import { useEffect, useRef } from "react";

// Hay que preguntar si podemos usar tailwind o bootstrap, siento que evitaría tneer que hacer este tipo de cosas comples
// URGE

export function useWheelScrollX<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        
        const canScrollX = el.scrollWidth > el.clientWidth;
        if (!canScrollX) return;
        el.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return ref;
}

export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let isDown = false;
    let startX = 0;
    let startLeft = 0;

    const down = (e: MouseEvent) => {
      isDown = true;
      el.classList.add("is-dragging");
      startX = e.pageX;
      startLeft = el.scrollLeft;
    };
    const move = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const dx = e.pageX - startX;
      el.scrollLeft = startLeft - dx;
    };
    const up = () => {
      isDown = false;
      el.classList.remove("is-dragging");
    };

    el.addEventListener("mousedown", down);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);

    return () => {
      el.removeEventListener("mousedown", down);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  return ref;
}
