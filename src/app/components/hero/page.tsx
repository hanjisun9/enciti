import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
    return (
        <div className="relative bg-gradient-to-r from-[#5F6F52] via-[#626F47] to-[#A4B465] bg-[length:200%_200%] animate-gradient text-white min-h-screen flex items-center justify-center">
            <div className="text-center p-6 sm:p-8">
                <Image
                    src="/hero/jaemin.png"
                    alt="icon"
                    width={180}
                    height={180}
                    className="absolute top-5 left-5 sm:left-10 w-20 sm:w-[180px] animate-bounce"
                />

                <Image
                    src="/hero/mark.png"
                    alt="icon"
                    width={200}
                    height={200}
                    className="absolute bottom-5 right-5 sm:right-10 w-24 sm:w-[200px] animate-bounce"
                />

                <Image
                    src="/hero/jeno.png"
                    alt="icon"
                    width={200}
                    height={200}
                    className="absolute top-16 sm:top-12 right-8 sm:right-20 w-24 sm:w-[200px] animate-bounce"
                />

                <Image
                    src="/hero/jisung.png"
                    alt="icon"
                    width={200}
                    height={200}
                    className="absolute bottom-8 sm:bottom-10 left-5 w-24 sm:w-[200px] animate-bounce"
                />

                <Image
                    src="/hero/haechan.png"
                    alt="icon"
                    width={200}
                    height={200}
                    className="hidden sm:block absolute left-10 sm:left-20 w-24 sm:w-[200px] animate-bounce"
                />

                <Image
                    src="/hero/renjun.png"
                    alt="icon"
                    width={200}
                    height={200}
                    className="hidden sm:block absolute top-5 left-1/2 -translate-x-1/2 w-24 sm:w-[200px] animate-bounce"
                />

                <Image
                    src="/hero/chenle.png"
                    alt="icon"
                    width={200}
                    height={200}
                    className="hidden sm:block absolute right-5 sm:right-30 w-24 sm:w-[200px] animate-bounce"
                />


                <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4">
                    Lorem ipsum dolor sit amet.
                </h1>
                <p className="text-base sm:text-lg md:text-xl mb-8 opacity-80 px-2 sm:px-0">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, laborum!
                </p>
                <Link href="/#blog">
                    <button className="bg-[#F5ECD5] text-[#3F4F44] font-bold py-2 px-6 sm:py-3 sm:px-8 rounded-full shadow-lg hover:scale-105 transition-transform duration-300 text-sm sm:text-base">
                        Mulai Sekarang
                    </button>
                </Link>
            </div>
        </div>
    );
}
