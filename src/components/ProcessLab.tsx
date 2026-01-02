
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Cpu, Code, Rocket } from 'lucide-react';

const ProcessLab = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start center", "end center"]
    });

    const steps = [
        {
            num: '01',
            icon: Cpu,
            title: 'هندسة الفكرة',
            desc: 'لا نبدأ بالكود، بل بالتشريح. نحلل المتطلبات ونصمم بنية برمجية صلبة تتحمل النمو المستقبلي.'
        },
        {
            num: '02',
            icon: Code,
            title: 'التكويد الدقيق',
            desc: 'نكتب شيفرات برمجية نظيفة (Clean Code) وفق أحدث معايير الأداء والأمان، لنضمن سرعة استجابة خيالية.'
        },
        {
            num: '03',
            icon: Rocket,
            title: 'إطلاق الواقع',
            desc: 'مرحلة التحول. نربط الأنظمة، نختبر الأداء الحقيقي، ونطلق مشروعك لينافس في السوق بقوة.'
        },
    ];

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section ref={sectionRef} id="process" className="py-32 px-6 dir-rtl bg-space-blue/50 relative overflow-hidden">

            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-neon/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="container mx-auto max-w-5xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full border border-cyan-neon/20 bg-cyan-neon/5 text-cyan-neon text-sm mb-6 font-mono">
                        SYSTEM ARCHITECTURE
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">مختبر التحول الرقمي</h2>
                    <p className="text-slate-gray max-w-2xl mx-auto text-lg leading-relaxed">
                        قصة مشروعك تبدأ هنا. رحلة مدروسة الخطوات، تحول الأفكار المجردة إلى أنظمة حية وتفاعلية.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Central Line (Mobile & Desktop Vertical Layout for Storytelling) */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block"></div>
                    <motion.div
                        style={{ height: lineHeight }}
                        className="absolute left-1/2 top-0 w-0.5 bg-gradient-to-b from-cyan-neon via-purple-500 to-cyan-neon -translate-x-1/2 hidden md:block origin-top box-shadow-glow"
                    ></motion.div>

                    <div className="space-y-12 md:space-y-32">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6 }}
                                className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Content Side */}
                                <div className={`flex-1 text-center ${i % 2 !== 0 ? 'md:text-left' : 'md:text-right'}`}>
                                    <div className="inline-block p-4 rounded-2xl bg-white/5 border border-white/10 mb-6 group-hover:border-cyan-neon/50 transition-colors">
                                        <step.icon className="text-cyan-neon w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{step.title}</h3>
                                    <p className="text-slate-gray leading-relaxed text-lg">{step.desc}</p>
                                </div>

                                {/* Center Node (Timeline Point) */}
                                <div className="relative z-10 hidden md:flex items-center justify-center w-12 h-12">
                                    <div className="w-4 h-4 rounded-full bg-space-blue border-2 border-cyan-neon shadow-[0_0_15px_rgba(0,240,255,0.5)] z-10"></div>
                                    <div className="absolute inset-0 bg-cyan-neon/20 rounded-full animate-ping-slow opacity-50"></div>
                                </div>

                                {/* Empty Side for Balance */}
                                <div className="flex-1 hidden md:block">
                                    <div className='text-8xl font-bold text-white/5 font-mono select-none flex justify-center items-center h-full'>
                                        {step.num}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProcessLab;
