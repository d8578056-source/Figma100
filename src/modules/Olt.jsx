import React from 'react';

const CertificateSection = () => {
    return (
        <section className="bg-[#F4F5F7] py-20 px-6 md:px-20 font-sans w-full">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">

                <div className="lg:w-1/3">
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-800 mb-2">
                        Createx Certificate
                    </p>
                    <h2 className="text-5xl font-black text-gray-900 leading-tight mb-8 gap-4  ">
                        Your expertise will <br /> be confirmed
                    </h2>

                    <p className="text-gray-600 mb-10">
                        We are accredited by international professional organizations and institutes:
                    </p>

                    <div className="flex flex-wrap items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all">
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-xl text-emerald-700">◎</span>
                            <span className="font-bold leading-none text-gray-800">DEL MAR<br /><span className="text-[10px]">STRATEGY</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-xl text-orange-400">≈</span>
                            <span className="font-bold leading-none text-gray-800 uppercase">Sentinal<br /><span className="text-[10px]">Consulting</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-emerald-400 text-xl">♥</span>
                            <span className="font-bold text-emerald-400">NATIONAL</span>
                        </div>
                    </div>
                </div>

                <div className="lg:w-2/3 w-full">
                    <div>

                    <img src="src/assets/images/bonr.png" alt="" />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default CertificateSection;