const ArchitectureDiagram = () => {
  const layers = [
    {
      label: "APPLICATION LAYER",
      color: "primary",
      items: ["Chat UI", "Agent Interface", "API Gateway", "Streaming"],
    },
    {
      label: "ORCHESTRATION LAYER",
      color: "secondary",
      items: ["Agent Workflows", "Tool Registry", "State Management", "Human-in-the-Loop"],
    },
    {
      label: "INTELLIGENCE LAYER",
      color: "accent",
      items: ["Model Router", "Prompt Registry", "Guardrails", "Output Validation"],
    },
    {
      label: "DATA LAYER",
      color: "glow-green",
      items: ["Vector DB", "RAG Pipeline", "Embedding Engine", "Document Processing"],
    },
    {
      label: "INFRASTRUCTURE LAYER",
      color: "glow-violet",
      items: ["Model Serving", "Monitoring", "Cost Tracking", "Experiment Tracking"],
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="tag-amber">SYSTEM ARCHITECTURE</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-4">
            The LLMOps <span className="gradient-text-cyan">Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A production LLM system is a layered architecture. Each layer has distinct operational concerns, failure modes, and optimization opportunities.
          </p>
        </div>

        <div className="space-y-3">
          {layers.map((layer, idx) => (
            <div key={idx} className="glass-card-hover p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="md:w-56 shrink-0">
                  <span className="font-mono text-xs text-muted-foreground tracking-widest">{layer.label}</span>
                </div>
                <div className="flex flex-wrap gap-2 flex-1">
                  {layer.items.map((item, i) => (
                    <span
                      key={i}
                      className="text-sm px-4 py-2 rounded-lg bg-muted/50 text-foreground/80 border border-border/50 font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Connection lines */}
        <div className="flex justify-center my-2">
          <div className="w-px h-4 bg-gradient-to-b from-primary/40 to-transparent" />
        </div>
        <div className="text-center">
          <span className="font-mono text-xs text-muted-foreground">↕ Observability & Governance across all layers</span>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureDiagram;
