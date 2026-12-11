import { useCallback, useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { cloudinary } from "~/lib/cloudinary";

const preventSave = (event: React.MouseEvent) => event.preventDefault();

const controlClass = "absolute bg-black px-4 py-2 text-2xl text-white rounded-full";

export default function ImageGallery({ images, title }: { images: string[]; title: string }) {
  const [current, setCurrent] = useState<number | null>(null);

  const close = useCallback(() => setCurrent(null), []);
  const step = useCallback(
    (delta: number) =>
      setCurrent((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  );

  // While the lightbox is open: lock page scroll and handle arrow/space/escape keys.
  useEffect(() => {
    if (current === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowRight" || event.key === " ") step(1);
      else if (event.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [current, close, step]);

  return (
    <div className="mx-auto w-[90%] sm:w-[80%]">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))]">
        {images.map((image, index) => (
          <button key={image} type="button" onClick={() => setCurrent(index)}>
            <img
              src={cloudinary(image, 800)}
              alt={`${title} ${index + 1}`}
              loading="lazy"
              className="h-[200px] w-full object-cover"
              onContextMenu={preventSave}
            />
          </button>
        ))}
      </div>

      {current !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title}, photo ${current + 1} of ${images.length}`}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90 text-white"
        >
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${controlClass} left-2.5 top-1/2 -translate-y-1/2`}>
            <FaArrowLeft />
          </button>
          <img
            src={cloudinary(images[current], 2000)}
            alt={`${title} ${current + 1}`}
            className="max-h-[75%] max-w-[75%] object-contain"
            onContextMenu={preventSave}
          />
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${controlClass} right-2.5 top-1/2 -translate-y-1/2`}>
            <FaArrowRight />
          </button>
          <button type="button" onClick={close} className={`${controlClass} right-2.5 top-2.5`}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}
