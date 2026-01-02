import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Phone, User, Briefcase, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: ''
    });
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    // Deployed Google Script URL
    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz5ccYEKLiRaoCJzDveC4UdRanF68rGqJSWCXk2HiLOJmBwtgg3_Q_THV7vrv3c7JwRnA/exec";

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.phone || !formData.service) {
            setStatus('error');
            setErrorMessage('يرجى تعبئة جميع الحقول المطلوبة.');
            return;
        }

        setStatus('submitting');
        setErrorMessage('');

        try {
            // Create FormData for reliable submission to Google Apps Script
            const submissionData = new FormData();
            submissionData.append('name', formData.name);
            submissionData.append('phone', formData.phone);
            submissionData.append('service', formData.service);

            await fetch(GOOGLE_SCRIPT_URL, {
                method: "POST",
                body: submissionData,
                mode: "no-cors",
                // Content-Type is set automatically by the browser for FormData
            });

            // Since we can't read the response in no-cors, we assume success if no network error
            setStatus('success');
            setFormData({ name: '', phone: '', service: '' });

            setTimeout(() => setStatus('idle'), 5000);

        } catch (error) {
            console.error("Submission Error:", error);
            setStatus('error');
            setErrorMessage('حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى أو التواصل عبر الواتساب.');
        }
    };

    return (
        <section id="contact" className="py-24 px-6 dir-rtl relative">
            <div className="container mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-card rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden text-center"
                >
                    {/* Background decorations */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-neon/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-white mb-4">ابدأ مشروعك الآن</h2>
                        <p className="text-slate-gray">دعنا نبني شيئاً استثنائياً معاً.</p>
                    </div>

                    <AnimatePresence mode="wait">
                        {status === 'success' ? (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="flex flex-col items-center justify-center py-12 space-y-4"
                            >
                                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/50 text-green-500 mb-4">
                                    <CheckCircle size={40} />
                                </div>
                                <h3 className="text-2xl font-bold text-white">تم استلام طلبك بنجاح!</h3>
                                <p className="text-slate-gray max-w-md">شكراً لتواصلك معنا. سيقوم فريقنا بمراجعة طلبك والتواصل معك في أقرب وقت ممكن.</p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="mt-6 text-cyan-neon hover:text-white transition-colors underline underline-offset-4"
                                >
                                    إرسال طلب آخر
                                </button>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="form"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="space-y-6"
                                onSubmit={handleSubmit}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Name Input */}
                                    <div className="relative group">
                                        <div className="absolute top-1/2 right-4 -translate-y-1/2 text-white/30 group-focus-within:text-cyan-neon transition-colors pointer-events-none">
                                            <User size={20} />
                                        </div>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="الاسم الكريم"
                                            className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pr-12 pl-4 text-white focus:outline-none focus:border-cyan-neon/50 focus:ring-1 focus:ring-cyan-neon/50 transition-all placeholder:text-white/20"
                                        />
                                    </div>

                                    {/* Phone Input */}
                                    <div className="relative group">
                                        <div className="absolute top-1/2 right-4 -translate-y-1/2 text-white/30 group-focus-within:text-cyan-neon transition-colors pointer-events-none">
                                            <Phone size={20} />
                                        </div>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="رقم الجوال"
                                            className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pr-12 pl-4 text-white focus:outline-none focus:border-cyan-neon/50 focus:ring-1 focus:ring-cyan-neon/50 transition-all placeholder:text-white/20"
                                            dir="rtl"
                                        />
                                    </div>
                                </div>

                                {/* Service Selection */}
                                <div className="relative group">
                                    <div className="absolute top-1/2 right-4 -translate-y-1/2 text-white/30 group-focus-within:text-cyan-neon transition-colors pointer-events-none">
                                        <Briefcase size={20} />
                                    </div>
                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pr-12 pl-4 text-white focus:outline-none focus:border-cyan-neon/50 focus:ring-1 focus:ring-cyan-neon/50 transition-all appearance-none cursor-pointer"
                                    >
                                        <option value="" disabled className="bg-space-blue text-slate-gray">اختر الخدمة المطلوبة</option>
                                        <option value="store-setup" className="bg-space-blue">تأسيس متجر سلة</option>
                                        <option value="custom-dev" className="bg-space-blue">تطوير وتخصيص (CSS/JS)</option>
                                        <option value="integration" className="bg-space-blue">ربط وتكامل (Integrations)</option>
                                        <option value="consultation" className="bg-space-blue">استشارة تقنية</option>
                                    </select>
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/30">
                                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                </div>

                                {status === 'error' && (
                                    <div className="flex items-center gap-2 text-red-400 bg-red-400/10 p-4 rounded-xl text-sm">
                                        <AlertCircle size={18} />
                                        <span>{errorMessage}</span>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full bg-gradient-to-r from-cyan-neon to-cyan-500 text-space-blue font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none transition-all flex items-center justify-center gap-2"
                                >
                                    {status === 'submitting' ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin" />
                                            <span>جاري الإرسال...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>إرسال الطلب</span>
                                            <Send size={18} />
                                        </>
                                    )}
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactForm;
