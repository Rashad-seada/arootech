
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing = () => {
    const plans = [
        {
            name: "البداية",
            price: "3,500",
            description: "للشركات الناشئة التي تبحث عن انطلاقة قوية.",
            features: [
                "تصميم واجهة متجر احترافية",
                "ربط بوابات الدفع والشحن",
                "تهيئة SEO أساسية",
                "دعم فني لمدة شهر"
            ],
            highlight: false
        },
        {
            name: "احترافي",
            price: "7,500",
            description: "الحل الأمثل للتوسع وزيادة المبيعات.",
            features: [
                "كل مميزات الباقة السابقة",
                "تعديلات CSS/JS مخصصة (Salla Custom)",
                "تصميم صفحات هبوط خاصة",
                "تحسين سرعة وأداء المتجر",
                "دعم فني لمدة 3 أشهر"
            ],
            highlight: true
        },
        {
            name: "شركات",
            price: "مخصص",
            description: "بنية تحتية كاملة للمؤسسات الكبرى.",
            features: [
                "تطوير تطبيقات ومزايا خاصة",
                "ربط API مع أنظمة خارجية (ERP/CRM)",
                "استشارات تقنية استراتيجية",
                "مدير حساب خاص",
                "دعم فني VIP على مدار الساعة"
            ],
            highlight: false
        }
    ];

    return (
        <section id="pricing" className="py-24 px-6 dir-rtl relative">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-block px-4 py-1.5 rounded-full border border-cyan-neon/20 bg-cyan-neon/5 text-cyan-neon text-sm mb-6 font-mono">
                        INVESTMENT
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">خطط تناسب طموحك</h2>
                    <p className="text-slate-gray max-w-2xl mx-auto">
                        اختر الخطة التي تضعك في المقدمة. شفافية كاملة، بدون تكاليف خفية.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`relative rounded-3xl p-8 border ${plan.highlight ? 'border-cyan-neon/50 bg-white/5 shadow-[0_0_30px_rgba(0,240,255,0.1)]' : 'border-white/10 bg-white/[0.02]'} hover:border-cyan-neon/30 transition-all duration-300 group`}
                        >
                            {plan.highlight && (
                                <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-cyan-neon text-space-blue font-bold px-4 py-1 rounded-full text-sm">
                                    الأكثر طلباً
                                </div>
                            )}

                            <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                            <p className="text-slate-gray/80 text-sm mb-6 min-h-[40px]">{plan.description}</p>

                            <div className="mb-8">
                                <span className="text-4xl font-bold text-white">{plan.price}</span>
                                {plan.price !== "مخصص" && <span className="text-slate-gray text-sm mr-2">ر.س</span>}
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <div className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center ${plan.highlight ? 'bg-cyan-neon/20 text-cyan-neon' : 'bg-white/10 text-white/50'}`}>
                                            <Check size={12} />
                                        </div>
                                        <span className="text-slate-gray/90 text-sm flex-1">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.highlight ? 'bg-cyan-neon text-space-blue hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                                اطلب الآن
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
