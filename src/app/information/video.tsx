export default function Video() {
  return (
    <div className="p-4 sm:p-6 md:p-8 flex justify-center">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
        <div className="aspect-video w-full">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/nAvjYapdSxk"
            title="Video Example"
            allowFullScreen
          ></iframe>
        </div>

        <div className="p-4 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#665A48] mb-2 text-center sm:text-left">
            NCT 2021| Beautiful
          </h2>
          <p className="text-gray-600 text-sm sm:text-base text-center sm:text-left">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dicta neque accusamus voluptate sequi, repellendus quo.
          </p>
        </div>
      </div>
    </div>
  );
}
