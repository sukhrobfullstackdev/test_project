import "./test_features_section.css";

const TestFeaturesSection = () => {
    const features = [
        {
            title: "Lorem Ipsum",
            description: "Ipsum passages, and more recently with desktop publishing",
        },
        {
            title: "Lorem Ipsum",
            description: "Ipsum passages, and more recently with desktop publishing",
        },
        {
            title: "Lorem Ipsum",
            description: "Ipsum passages, and more recently with desktop publishing",
        }
    ];
    return (
        <section className="features" id="features">
                <h2>Product Features</h2>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div className="feature-card" key={index}>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
        </section>
    );
}

export default TestFeaturesSection;