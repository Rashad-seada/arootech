import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'القدرات', href: '#capabilities' },
        { name: 'سلة برو', href: '#salla-bridge' },
        { name: 'العملية', href: '#process' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 dir-rtl ${scrolled ? 'bg-space-blue/80 backdrop-blur-lg border-b border-white/5' : 'bg-transparent'}`}>
            <div className="container mx-auto px-6 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-neon font-sans tracking-wide">
                        AROOTECH
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-white/70 hover:text-cyan-neon transition-colors text-sm font-medium"
                            >
                                {link.name}
                            </a>
                        ))}
                        <button className="px-6 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all text-sm backdrop-blur-sm">
                            تواصل معنا
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-space-blue/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-6 animate-in slide-in-from-top-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-white/80 hover:text-cyan-neon text-lg text-center py-2"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <button className="w-full py-3 bg-cyan-neon/10 border border-cyan-neon/30 text-cyan-neon rounded-lg font-bold">
                        تواصل معنا
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
