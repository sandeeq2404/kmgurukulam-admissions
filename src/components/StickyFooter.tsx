export default function StickyFooter() {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-md z-50">
      <div className="flex justify-around items-center py-2">

        <a href="tel:90031 24400" className="flex flex-col items-center text-xs">
          <div className="bg-yellow-400 text-white p-2 rounded-full mb-1 shadow">
            📞
          </div>
          Call
        </a>

        <a
          href="https://maps.google.com/?q=Little+Orchids+Preschool+Chennai"
target="_blank"
className="flex flex-col items-center text-xs"
>
  <div className="bg-blue-100 p-2 rounded-full mb-1">
    📍
  </div>
  Location
</a>

        <a
          href="https://wa.me/9190031 24400"
          target="_blank"
          className="flex flex-col items-center text-xs"
        >
          <div className="bg-green-100 p-2 rounded-full mb-1">
            💬
          </div>
          WhatsApp
        </a>

      </div>
    </div>
  );
}