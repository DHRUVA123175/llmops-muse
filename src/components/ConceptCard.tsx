interface ConceptCardProps {
  number: string;
  title: string;
  tagLabel: string;
  tagClass: string;
  description: string;
  details: string[];
  tools?: string[];
}

const ConceptCard = ({ number, title, tagLabel, tagClass, description, details, tools }: ConceptCardProps) => {
  return (
    <div className="glass-card-hover p-8 md:p-10 group">
      <div className="flex items-start gap-6 mb-6">
        <span className="section-number group-hover:text-primary/20 transition-colors duration-500">{number}</span>
        <div className="pt-2">
          <span className={tagClass}>{tagLabel}</span>
          <h3 className="text-2xl md:text-3xl font-bold mt-3 mb-2">{title}</h3>
        </div>
      </div>

      <p className="text-muted-foreground leading-relaxed mb-6 text-base">{description}</p>

      <ul className="space-y-3 mb-6">
        {details.map((detail, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-foreground/80">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>

      {tools && tools.length > 0 && (
        <div className="pt-4 border-t border-border/50">
          <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Key Tools</span>
          <div className="flex flex-wrap gap-2 mt-2">
            {tools.map((tool, i) => (
              <span key={i} className="text-xs font-mono px-2 py-1 rounded bg-muted text-muted-foreground">
                {tool}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ConceptCard;
