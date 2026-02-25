"use client";

import Image from "next/image";

interface Member {
    id: number;
    name: string;
    role: string;
    avatar: string;
}

const members: Member[] = [
    { id: 1, name: "Wazeem Al Mulk", role: "Traveler", avatar: "/abdul.png" },
    { id: 2, name: "Aisha Al Saud", role: "Explorer", avatar: "/abdul.png" },
    { id: 3, name: "Omar Al Harbi", role: "Photographer", avatar: "/abdul.png" },
    { id: 4, name: "Sara Al Qahtani", role: "Guide", avatar: "/abdul.png" },
];

export default function MembersGrid() {
    return (
        <section className="container mx-auto mt-16">
            <h2 className="text-white text-[40px] font-bold text-center">Members</h2>
            <p className="text-white/70 text-[18px] text-center max-w-[640px] mx-auto mt-3">
                Meet the travelers, creators, and guides who share the spirit of exploring Saudi Arabia.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                {members.map((m) => (
                    <div key={m.id} className="rounded-[28px] bg-white/5 border border-white/10 px-6 py-8">
                        <div className="flex items-center gap-4">
                            <Image src={m.avatar} alt={m.name} width={72} height={72} className="h-14 w-14 rounded-full" />
                            <div className="flex flex-col">
                                <h3 className="text-white font-semibold text-lg leading-tight">{m.name}</h3>
                                <p className="text-white/60 text-sm">{m.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
