// app/page.tsx
import Image from "next/image";

const profiles = [
    {
        name: "Na Jaemin",
        image: "/na-jaemin.jpg",
        video: "https://youtube.com/watch?v=xxxx",
        details: {
            "Tanggal Lahir": "13 Agustus 2000",
            "Hobi": "Fotografi, Olahraga",
            "Favorite Food": "Tteokbokki",
        },
    },
    {
        name: "Lee Jeno",
        image: "/lee-jeno.jpg",
        video: "https://youtube.com/watch?v=yyyy",
        details: {
            "Tanggal Lahir": "23 April 2000",
            "Hobi": "Olahraga, Gaming",
            "Favorite Food": "Ayam Goreng",
        },
    },
    {
        name: "Lee Donghyuck",
        image: "/lee-donghyuck.jpg",
        video: "https://youtube.com/watch?v=zzzz",
        details: {
            "Tanggal Lahir": "6 Juni 2000",
            "Hobi": "Bernyanyi, Menulis Lagu",
            "Favorite Food": "blablabla",
        },
    },
];

export default function MemDream() {
    return (
        <main className="bg-[#faf9f6] min-h-screen flex justify-center items-center p-4 sm:p-8 relative">
            {/* Tombol Back */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                <a
                    href="/unitt"
                    className="bg-gray-200 text-gray-700 px-3 py-2 sm:px-4 sm:py-2 rounded-lg shadow hover:bg-gray-300 transition text-sm sm:text-base"
                >
                    Back
                </a>
            </div>

            <div className="flex flex-col gap-6 sm:gap-8 w-full max-w-5xl">
                <h1 className="text-2xl sm:text-4xl font-extrabold text-center sm:text-left">
                    Member NCT Dream
                </h1>
                {profiles.map((profile, idx) => (
                    <div
                        key={idx}
                        className="flex flex-col sm:flex-row items-center sm:items-start bg-white rounded-xl shadow-md p-4 sm:p-6 gap-4 sm:gap-6"
                    >
                        {/* Foto Profil Besar */}
                        <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full border-8 border-white overflow-hidden shadow-lg shrink-0">
                            <Image
                                src={profile.image}
                                alt={profile.name}
                                width={160}
                                height={160}
                                className="object-cover w-full h-full"
                            />
                        </div>

                        {/* Detail Biodata */}
                        <div className="flex-1 text-center sm:text-left">
                            <h3 className="text-lg sm:text-xl font-semibold text-blue-600 mb-2 sm:mb-4">
                                {profile.name}
                            </h3>
                            <ul className="text-gray-700 text-sm sm:text-base space-y-1 sm:space-y-2">
                                {Object.entries(profile.details).map(([label, value], i) => (
                                    <li key={i} className="flex flex-col sm:flex-row sm:items-center">
                                        <span className="font-medium sm:w-40">{label}:</span>
                                        <span className="sm:ml-2">{value}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Tombol Video */}
                        <div className="mt-4 sm:mt-0 shrink-0">
                            <a
                                href={profile.video}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col items-center justify-center border-2 border-blue-500 rounded-full px-6 py-3 sm:px-8 sm:py-4 shadow hover:bg-blue-50 transition text-sm sm:text-base"
                            >
                                <span className="text-gray-600">Lihat Video</span>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
