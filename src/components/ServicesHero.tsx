'use client';

export default function ServicesHero() {
    return (
        <section className="relative pb-24" style={{ paddingTop: '240px', paddingLeft: '10vw', paddingRight: '10vw' }}>
            <div className="max-w-[1800px] mx-auto">
                <span className="block text-pink-500 font-mono tracking-wider mb-6 text-sm md:text-base">
                    CAPABILITIES
                </span>
                <h1 className="text-[12vw] leading-[0.8] font-black tracking-tighter text-white mb-12 mix-blend-difference">
                    DOMINATION<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-orange-500 to-pink-500 bg-[length:200%_auto] animate-gradient">
                        PROTOCOL
                    </span>
                </h1>
                <div className="flex flex-col md:flex-row gap-8 md:gap-24 items-start max-w-4xl">
                    <p className="text-xl md:text-2xl text-white/60 leading-relaxed font-light">
                        We don&apos;t just optimize for AI. We engineer the consensus reality that AI models perceive.
                        This is the new infrastructure of influence.
                    </p>
                </div>
            </div>
        </section>
    );
}
