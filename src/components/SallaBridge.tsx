
import { motion } from 'framer-motion';

const SallaBridge = () => {
    return (
        <section id="salla-bridge" className="py-24 px-6 dir-rtl overflow-hidden">
            <div className="container mx-auto max-w-6xl">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1 text-right"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                            سلة.. <span className="text-cyan-neon">بلا حدود</span>
                        </h2>
                        <p className="text-slate-gray text-lg mb-8 leading-relaxed">
                            نستخدم تقنيات CSS و JS المخصصة لكسر &quot;الشكل التقليدي&quot;. سيشعر متجرك وكأنه منصة عالمية مخصصة بالكامل، مع احتفاظك بسهولة لوحة تحكم سلة.
                        </p>

                        <div className="space-y-4">
                            {['تصميم واجهات احترافية', 'تجربة مستخدم مخصصة', 'أداء عالي السرعة'].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-neon box-shadow-glow"></div>
                                    <span className="text-white/90">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1 w-full"
                    >
                        <div className="relative">
                            <img
                                src="/images/salla-custom.png"
                                alt="Salla Custom Integration"
                                className="w-full h-auto object-contain"
                            />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default SallaBridge;
