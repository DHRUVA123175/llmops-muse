import HeroSection from "@/components/HeroSection";
import ConceptCard from "@/components/ConceptCard";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import { concepts } from "@/data/llmops-concepts";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />

      {/* Divider */}
      <div className="glow-line" />

      {/* What is LLMOps */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="tag-green">DEFINITION</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6">
            What is <span className="gradient-text-magenta">LLMOps</span>?
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            LLMOps (Large Language Model Operations) is the set of practices, tools, and workflows
            required to reliably develop, deploy, monitor, and maintain LLM-powered applications in
            production. It extends traditional MLOps principles to address the unique challenges of
            foundation models: non-deterministic outputs, prompt sensitivity, massive compute requirements,
            hallucination risks, and rapidly evolving model capabilities.
          </p>
          <div className="glass-card p-6 text-left">
            <p className="font-mono text-sm text-primary mb-2">// The core difference</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Traditional MLOps focuses on training and deploying custom models. LLMOps focuses on
              <span className="text-foreground font-medium"> orchestrating pre-trained foundation models</span> —
              managing prompts as code, implementing retrieval pipelines, building guardrails for safety,
              optimizing inference costs, and coordinating multi-agent workflows. The model is often a
              black box you configure, not a model you build from scratch.
            </p>
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* Concepts Grid */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="tag-cyan">12 CORE PILLARS</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4">
              The Complete <span className="gradient-text">LLMOps Framework</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Each pillar represents a critical operational domain. Mastering all twelve transforms you
              from someone who builds demos to someone who ships production AI.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {concepts.map((concept) => (
              <ConceptCard key={concept.number} {...concept} />
            ))}
          </div>
        </div>
      </section>

      <div className="glow-line" />

      <ArchitectureDiagram />

      <div className="glow-line" />

      {/* Footer CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to operationalize your <span className="gradient-text">AI systems</span>?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            LLMOps isn't a destination — it's a continuous practice. Start with observability,
            add evaluation, then iterate. The best production AI teams build these capabilities incrementally.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="tag-cyan">Ship with confidence</span>
            <span className="tag-magenta">Monitor relentlessly</span>
            <span className="tag-amber">Optimize continuously</span>
          </div>
        </div>
      </section>

      {/* Bottom bar */}
      <footer className="border-t border-border/50 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-mono text-sm text-muted-foreground">
            LLMOps Guide — Built for AI Architects & Engineers
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} — Knowledge is the best model weight.
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
