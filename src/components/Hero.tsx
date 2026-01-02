import { motion } from 'framer-motion';
import Carousel3D from './Carousel3D';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-32 pb-20 dir-rtl text-center">

            <div className="absolute inset-0 z-0 select-none">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-70"
                >
                    <source src="/videos/hero.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-space-blue/40"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-space-blue/80 via-transparent to-transparent"></div>
            </div>

            {/* Ambient Glow - Adjusted for video */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-neon/10 rounded-full blur-[100px] -z-10 animate-pulse-slow"></div>

            <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center gap-12 px-6">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-cyan-neon/30 bg-cyan-neon/10 backdrop-blur-md shadow-[0_0_20px_rgba(0,240,255,0.2)] mt-10 md:mt-0"
                >
                    <div className="w-2 h-2 rounded-full bg-cyan-neon shadow-[0_0_10px_rgba(0,240,255,1)] animate-pulse"></div>
                    <span className="text-cyan-neon text-sm font-semibold tracking-wide">هندسة برمجيات متقدمة</span>
                </motion.div>

                <div className="space-y-6 flex flex-col items-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight tracking-tighter"
                    >
                        <span className="block text-white opacity-90 drop-shadow-sm mb-2">إذا كنت تتخيل الفكرة..</span>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-white to-cyan-300 text-glow block pb-2">
                            نحن نبرمج الواقع
                        </span>
                    </motion.h1>
                    <div className="h-px w-32 bg-gradient-to-r from-transparent via-cyan-neon/70 to-transparent mt-8"></div>
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-slate-gray text-base md:text-xl max-w-2xl leading-relaxed font-light"
                >
                    نتجاوز القوالب الجاهزة. نبني <span className="text-white font-semibold drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">منصات مخصصة</span>، ومتاجر سلة <span className="text-white font-semibold drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">بأداء عالٍ</span>، مُهندسة لمستقبل التجارة الإلكترونية في المملكة.
                </motion.p>


            </div>

            {/* Full Width Carousel Section */}
            <div className="w-full mt-4 pb-12">
                <Carousel3D />
            </div>      </section >
    );
};

export default Hero;
