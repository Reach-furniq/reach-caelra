import { Zap, Sparkles, CheckCircle, Palette, Image, Layers } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Zap,
      title: "Accelerate Design Decisions",
      description: "Review multiple furniture concepts quickly and move through design evaluation with greater clarity, reducing delays and rework in the development process."
    },
    {
      icon: Sparkles,
      title: "Elevate Product Perception",
      description: "Present furniture with premium realism and refinement, helping products appear more sophisticated, market-ready, and aligned with high-value brand positioning."
    },
    {
      icon: CheckCircle,
      title: "Improve Approval Confidence",
      description: "Enable management teams, clients, and partners to understand designs clearly through high-quality visuals, leading to faster and more confident approvals."
    },
    {
      icon: Palette,
      title: "Stronger Material and Finish Communication",
      description: "Showcase wood, fabric, metal, and surface finishes more convincingly so stakeholders can better evaluate product quality and design intent."
    },
    {
      icon: Image,
      title: "Support Premium Marketing and Launch Content",
      description: "Transform design outputs into high-quality visuals suitable for websites, catalogs, presentations, and campaigns, ensuring consistent brand communication."
    },
    {
      icon: Layers,
      title: "Bridge Design and Sales Workflows",
      description: "Create a unified visual language that supports both internal reviews and external selling, helping teams communicate ideas more effectively across the business."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-peach-600">
          Benefits of REACH Caelra
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Advanced furniture design and visualization platform for faster decisions, stronger communication, and premium product presentation.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-gray-100 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start space-x-4">
                <div className="bg-peach-50 p-3 rounded-lg flex-shrink-0">
                  <benefit.icon className="w-8 h-8 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-peach-400 mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;