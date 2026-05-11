import "./test_hero.css";

const TestHeroSection = () => {
    return (
        <section className="hero">
            <div className="hero_content">
                <h2>Lorem Ipsum is simply dummy text of the printing</h2>
            </div>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil, obcaecati dolores. A voluptatem obcaecati rerum.</p>
            <button className="hero_btn">Buy Now</button>
            <div className="hero_image">
                <img src="https://plus.unsplash.com/premium_photo-1778145833266-ed2bdb17076c?q=80&w=1159&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="stones" /></div> 
        </section>
    );
}

export default TestHeroSection;