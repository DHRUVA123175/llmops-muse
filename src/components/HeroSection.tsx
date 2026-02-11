import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 mesh-background opacity-80" />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-20 left-[15%] w-72 h-72 rounded-full bg-primary/10 blur-[100px] animate-float" />
      <div className="absolute bottom-20 right-[10%] w-96 h-96 rounded-full bg-secondary/10 blur-[120px] animate-float-delayed" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-glow-violet/5 blur-[150px] animate-pulse-glow" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-block mb-6">
          <span className="tag-cyan">FOR AI ARCHITECTS & ENGINEERS</span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.05]">
          The Complete Guide to{" "}
          <span className="gradient-text">LLMOps</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Master the operational backbone of production AI systems. From model deployment
          to agent orchestration — everything you need to ship reliable LLM-powered applications at scale.
        </p>
        <div className="flex flex-wrap gap-3 justify-center mb-16">
          <span className="tag-magenta">Prompt Management</span>
          <span className="tag-cyan">Model Evaluation</span>
          <span className="tag-amber">RAG Pipelines</span>
          <span className="tag-violet">Agent Orchestration</span>
          <span className="tag-green">Observability</span>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs font-mono uppercase tracking-widest">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary/60 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
