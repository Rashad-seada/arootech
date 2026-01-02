import { motion } from 'framer-motion';
import {
    Code2,
    Smartphone,
    ShoppingCart,
    Cpu,
    Palette,
    Globe
} from 'lucide-react';

const BentoGrid = () => {
    const services = [
        {
            title: "منصات مخصصة",
            description: "نطور أنظمة ويب متقدمة تواكب حجم أعمالك وتلبي احتياجاتك الدقيقة.",
            icon: <Globe className="w-8 h-8 text-cyan-neon" />,
            colSpan: "md:col-span-2",
            delay: 0.1
        },
        {
            title: "تطبيقات الجوال",
            description: "تجارب أصلية (Native) وسلسة على iOS و Android بأحدث التقنيات.",
            icon: <Smartphone className="w-8 h-8 text-cyan-neon" />,
            colSpan: "md:col-span-1",
            delay: 0.2
        },
        {
            title: "تخصيص متاجر سلة",
            description: "نحول متجر سلة العادي إلى واجهة احترافية تعكس هوية علامتك التجارية.",
            icon: <ShoppingCart className="w-8 h-8 text-cyan-neon" />,
            colSpan: "md:col-span-1",
            delay: 0.3
        },
        {
            title: "تصميم واجهات UI/UX",
            description: "جماليات مدروسة تركز على تجربة المستخدم وسهولة التصفح.",
            icon: <Palette className="w-8 h-8 text-cyan-neon" />,
            colSpan: "md:col-span-1",
            delay: 0.4
        },
        {
            title: "حلول الذكاء الاصطناعي",
            description: "دمج خوارزميات الذكاء الاصطناعي لتحليل البيانات وأتمتة العمليات.",
            icon: <Cpu className="w-8 h-8 text-cyan-neon" />,
            colSpan: "md:col-span-1",
            delay: 0.5
        },
        {
            title: "تطوير واجهات خلفية",
            description: "بنية تحتية صلبة وآمنة تضمن استقرار وموثوقية خدماتك الرقمية.",
            icon: <Code2 className="w-8 h-8 text-cyan-neon" />,
            colSpan: "md:col-span-2",
            delay: 0.6
        }
    ];

    return (
        <section className="relative py-24 px-6 dir-rtl overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full bg-space-blue/50 pointer-events-none -z-10" />

            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-cyan-neon/5 rounded-full blur-[120px] -z-10" />

            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold"
                    >
                        قدراتنا <span className="text-cyan-neon">التقنية</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-gray max-w-2xl mx-auto text-lg"
                    >
                        حزمة متكاملة من الخدمات الرقمية لبناء منظومة تقنية متينة لمشروعك.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: service.delay, duration: 0.5 }}
                            className={`${service.colSpan} group relative p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-colors duration-300 overflow-hidden`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-neon/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10 flex flex-col h-full items-start text-right">
                                <div className="p-3 rounded-2xl bg-white/5 mb-6 group-hover:bg-cyan-neon/10 transition-colors duration-300">
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-neon transition-colors duration-300">
                                    {service.title}
                                </h3>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BentoGrid;
