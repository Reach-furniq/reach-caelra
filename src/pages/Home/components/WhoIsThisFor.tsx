const WhoIsThisFor = () => {
  return (
    <section className="py-16 bg-peach-100">
      <div className="container mx-auto px-4 max-w-5xl">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-primary">
          Who Is REACH Caelra For?
        </h2>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 text-center max-w-3xl mx-auto">
          REACH Caelra for Furniture Design is built for teams across the furniture value chain who need stronger design communication, faster concept development, and more persuasive product presentation.
        </p>

        {/* Manufacturers */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Furniture manufacturers
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Develop new collections and communicate product ideas clearly across design, management, sales, and dealer networks.
            </li>
          </ul>
        </div>

        {/* Design studios */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Furniture design studios
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Gain greater creative control, explore concepts deeply, and deliver more persuasive client presentations.
            </li>
          </ul>
        </div>

        {/* Custom furniture */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Custom furniture businesses
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Help clients visualize bespoke concepts clearly before fabrication begins, improving confidence and reducing revisions.
            </li>
          </ul>
        </div>

        {/* Upholstery */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Upholstery and sofa brands
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Create more believable padded furniture designs with better control over softness, volume, and material expression.
            </li>
          </ul>
        </div>

        {/* Product teams */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Product development teams
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Achieve faster review cycles, clearer iterations, and stronger alignment between concept development and approvals.
            </li>
          </ul>
        </div>

        {/* Marketing */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Visualization and marketing teams
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Create high-quality renders, launch visuals, brochures, and digital content that elevate product perception.
            </li>
          </ul>
        </div>

        {/* Merchandising */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Interior product teams and merchandisers
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Evaluate furniture in styled environments to better understand assortment strength, mood, and commercial appeal.
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default WhoIsThisFor;