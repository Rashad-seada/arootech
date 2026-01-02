

const Footer = () => {
    return (
        <footer className="bg-space-blue border-t border-white/5 pt-16 pb-8 dir-rtl text-right">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2 space-y-4">
                        <h3 className="text-2xl font-bold text-white tracking-wider">AROOTECH</h3>
                        <p className="text-slate-gray max-w-sm leading-relaxed">
                            نحن نبرمج الواقع. نبني منصات مخصصة ومتاجر سلة متطورة لمستقبل التجارة الإلكترونية في السعودية.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="space-y-4">
                        <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
                        <ul className="space-y-2 text-slate-gray text-sm">
                            <li><a href="#capabilities" className="hover:text-cyan-neon transition-colors">القدرات</a></li>
                            <li><a href="#salla-bridge" className="hover:text-cyan-neon transition-colors">سلة برو</a></li>
                            <li><a href="#process" className="hover:text-cyan-neon transition-colors">مختبر التطوير</a></li>
                        </ul>
                    </div>

                    {/* Legal/Contact */}
                    <div className="space-y-4">
                        <h4 className="text-white font-bold mb-4">تواصل</h4>
                        <p className="text-slate-gray text-sm">Info@arootech.sa</p>
                        <p className="text-slate-gray text-sm">الرياض، المملكة العربية السعودية</p>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-gray">
                    <p>© {new Date().getFullYear()} Arootech. جميع الحقوق محفوظة.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
                        <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
