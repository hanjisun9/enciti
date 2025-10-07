import Image from "next/image";
import Link from "next/link";

export default function BlogSpot() {
  return (
    <main className="bg-[#faf9f6] min-h-screen p-8">
      <div className="bg-[#F2EED7] p-8 h-auto md:h-[90vh] w-full mt-10 flex flex-col md:flex-row gap-8">
        <div className="bg-[#A9B388] p-4 w-full md:w-[40%] -mx-0 md:-mx-12 -mt-0 md:-mt-18 rounded-1xl flex justify-center">
          <div className="bg-[#faf9f6] p-4 w-full h-auto md:h-[85vh]">
            <div className="bg-[#CCD6A6] p-4 w-full h-auto md:h-[80vh] flex items-center justify-center">
              <Image
                src="/blog/nct.png"
                alt="yow"
                width={600}
                height={600}
                className="object-contain max-w-full md:max-w-[500px] ml-0 md:ml-7"
              />
            </div>
          </div>
        </div>

        <div className="bg-[#faf9f6] p-8 w-full md:w-[70%] h-auto md:h-[77vh] mt-5 md:mt-15">
          <article className="max-w-3xl ml-0">
            <p className="uppercase tracking-widest text-xs font-semibold text-gray-500 mb-2">
              By: Azizah Nur Faridah • 14 Sept 2025
            </p>

            <h1 className="font-serif text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
              NCT | Neo Culture Technology
            </h1>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8">
              Lorem ipsum dolor sit amet.{" "}
              <span className="font-semibold text-pink-600">Lorem, ipsum.</span>!
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat
              quidem in aut exercitationem harum minima molestias? Soluta, a
              error? Ut libero eligendi tempore consectetur mollitia nam aut
              aliquid officiis totam?
            </p>

            {/* Konten utama */}
            <p className="text-sm md:text-base text-gray-600 leading-7 mb-6">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Distinctio, blanditiis.
              <span className="italic text-gray-900">
                {" "}
                Lorem ipsum dolor sit.{" "}
              </span>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed
              excepturi rem quia fugit corporis perferendis.
            </p>

            {/* Quote */}
            <blockquote className="border-l-4 border-pink-500 pl-4 md:pl-6 my-6 md:my-8 text-lg md:text-2xl font-serif italic text-gray-700">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi,
              officia.
            </blockquote>

            <div className="mt-6 md:mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/#unit">
                <button className="px-6 py-3 bg-black text-white text-sm font-semibold rounded-full hover:bg-gray-800">
                  View Unit
                </button>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
