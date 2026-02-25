import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#1A1A1A] mt-24">
            <div className="container mx-auto py-16 border-t border-white/15">
                <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex flex-col gap-6">
                        <Link href="/" className="inline-flex">
                            <Image src="/logo.png" alt="logo" width={213} height={118} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-12 lg:grid-cols-3">
                        <div className="flex flex-col gap-4">
                            <h4 className="text-white text-xl font-semibold">About</h4>
                            <Link href="/" className="text-white/60 hover:text-white transition">About us</Link>
                            <Link href="/members" className="text-white/60 hover:text-white transition">Members</Link>
                            <Link href="/gallery" className="text-white/60 hover:text-white transition">News &amp; Blog</Link>
                        </div>

                        <div className="flex flex-col gap-4">
                            <h4 className="text-white text-xl font-semibold">Contact</h4>
                            <Link href="/" className="text-white/60 hover:text-white transition">Instagram</Link>
                            <Link href="/" className="text-white/60 hover:text-white transition">Twitter</Link>
                            <Link href="/" className="text-white/60 hover:text-white transition">Facebook</Link>
                        </div>

                        <div className="flex flex-col gap-4">
                            <h4 className="text-white text-xl font-semibold">Support</h4>
                            <Link href="/" className="text-white/60 hover:text-white transition">Support Center</Link>
                            <Link href="/" className="text-white/60 hover:text-white transition">Feedback</Link>
                            <Link href="/" className="text-white/60 hover:text-white transition">Accessibility</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
