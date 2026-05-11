import "./test_header.css";

const TestHeader = () => {
    return (
        <header>
            <div className="container">
                <h1 className="logo">
                    Sukhrobbek Odilov Corp.
                </h1>
                <nav className="nav">
                    <a href="#features">Features</a>
                    <a href="#contact">Contact</a>
                </nav>
            </div>
            
        </header>
    );
}

export default TestHeader;