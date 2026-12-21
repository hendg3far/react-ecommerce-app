import { useState } from "react";

export default function ImageGallery({ images, title }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="overflow-hidden rounded-xl bg-gray-100">
        <img
          src={images[active]}
          alt={title}
          className="aspect-square w-full object-contain"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {images.map((img, i) => (
            <button
              key={img}
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              className={`overflow-hidden rounded-lg border-2 bg-gray-100 ${
                i === active ? "border-indigo-600" : "border-transparent"
              }`}
            >
              <img src={img} alt="" className="h-16 w-16 object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
