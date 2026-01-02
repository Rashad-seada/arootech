
import { motion, useAnimationFrame } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
    { id: 1, title: "Real Estate", image: "/images/real-estate.png" },
    { id: 2, title: "AI Platform", image: "/images/ai-platform.png" },
    { id: 3, title: "SaaS Dashboard", image: "/images/saas-dashboard.png" },
    { id: 4, title: "E-Commerce", image: "/images/ecommerce.png" },
];

// Duplicating for seamless loop
const items = [...projects, ...projects, ...projects, ...projects];

const Card = ({ item, index, offset }: { item: any, index: number, offset: number }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [style, setStyle] = useState({});

    useAnimationFrame(() => {
        if (!ref.current) return;

        const isMobile = window.innerWidth < 768;
        const cardWidth = isMobile ? 300 : 500;
        const gap = isMobile ? 32 : 48; // mx-4 (16*2) vs mx-6 (24*2)

        const totalWidth = items.length * (cardWidth + gap);

        // Calculate current X position in the "track"
        let currentX = (index * (cardWidth + gap)) + offset;

        // Calculate 3D transforms
        const rect = ref.current.getBoundingClientRect();
        const centerX = window.innerWidth / 2;
        const cardCenter = rect.left + rect.width / 2;
        const dist = (cardCenter - centerX);

        // Rotation logic
        const maxAngle = 45;
        const transitionZone = window.innerWidth / 1.5;

        let rotateY = 0;
        if (dist > 0) {
            rotateY = -1 * Math.min(maxAngle, (dist / transitionZone) * maxAngle);
        } else {
            rotateY = Math.min(maxAngle, (Math.abs(dist) / transitionZone) * maxAngle);
        }

        setStyle({
            transform: `perspective(1000px) rotateY(${rotateY}deg) scale(${1 - Math.abs(dist) / 3000})`,
            opacity: 1
        });
    });

    return (
        <motion.div
            ref={ref}
            className="w-[300px] h-[200px] md:w-[500px] md:h-[320px] mx-4 md:mx-6 shrink-0"
            style={style}
        >
            {/* Image Card - Transparent Background */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl group border border-white/10 bg-transparent">
                <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                />
                {/* Optional Overlay on Hover */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>

                {/* Title Overlay (Optional, consistent with 'screen' look) */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white font-medium text-sm">{item.title}</span>
                </div>
            </div>
        </motion.div>
    );
};

const Carousel3D = () => {
    const [offset, setOffset] = useState(0);

    useAnimationFrame((t, delta) => {
        const speed = 0.05;
        setOffset(prev => prev - (speed * delta));
    });

    return (
        <div className="relative w-full overflow-hidden py-16 perspective-1000 z-20">
            {/* Edge Fading Removed as requested */}

            <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
                {items.map((item, index) => (
                    <Card key={`${item.id}-${index}`} item={item} index={index} offset={0} />
                ))}
            </div>
        </div>
    );
};

export default Carousel3D;
