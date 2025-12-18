import { useEffect, type RefObject } from "react";

export default function useOutsideClick<T extends HTMLElement>(
  ref: RefObject<T>,
  exceptionId: string,
  cb: () => void
) {
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        ref.current &&
        !ref.current.contains(event.target as Node) &&
        (event.target as HTMLElement)?.id !== exceptionId
      ) {
        return cb();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [ref, exceptionId, cb]);
}
