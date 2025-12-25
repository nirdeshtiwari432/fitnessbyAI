export default function ImageModal({ image, onClose }) {
  if (!image) return null;

  const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
    image
  )}`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 p-4 rounded-lg max-w-md w-full relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-xl font-bold text-gray-600 hover:text-red-500"
        >
          ✖
        </button>

        <h3 className="text-lg font-semibold mb-3 text-center">
          AI Generated Image
        </h3>

        <img
          src={imageUrl}
          alt={image}
          className="rounded-md w-full object-cover"
        />

        <p className="text-center mt-3 text-sm text-gray-600 dark:text-gray-300">
          {image}
        </p>
      </div>
    </div>
  );
}
