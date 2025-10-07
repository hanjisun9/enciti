import Image from "next/image";

const photos = [
  { src: "/galery/nct1.jpeg", title: "To The World | in Tokyo", category: "NCT" },
  { src: "/galery/dream1.jpeg", title: "ISTJ Winner | 1st", category: "NCT Dream" },
  { src: "/galery/127-1.jpeg", title: "Home Not Alone | Be There For Me", category: "NCT 127" },
  { src: "/galery/wayv1.jpeg", title: "On My Youth | The 2nd Album", category: "WayV" },
  { src: "/galery/wish1.jpeg", title: "Stedy | The 1st Mini Album", category: "NCT Wish" },
  { src: "/galery/u1.jpeg", title: "90's Love | Resonance Pt. 2", category: "NCT U" },
  { src: "/galery/2020.jpeg", title: "RESONANCE Pt. 1 | The 2nd Full Album", category: "NCT 2020" },
  { src: "/galery/2021.jpeg", title: "Beautiful", category: "NCT 2021" },
  { src: "/galery/djj.jpeg", title: "Perfume | Debut Mini Album", category: "DoJaeJung" }
];

export default function Galeryy() {
  return (
    <section id="galery" className=" bg-[#faf9f6] px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold pb-8 text-center">
        Gallery NCT
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {photos.map((photo, idx) => (
          <div key={idx} className="group relative overflow-hidden rounded-lg shadow-md">
            <Image
              src={photo.src}
              alt={photo.title}
              width={600}
              height={400}
              className="object-cover w-full h-56 sm:h-64 md:h-72 lg:h-80 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-3 
     opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">

              <p className="text-xs sm:text-sm uppercase tracking-wide">{photo.category}</p>
              <h3 className="text-sm sm:text-base md:text-lg font-semibold">{photo.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
