import { Outlet } from "react-router-dom";
import TestHeader from "../test_header/TestHeader";
import TestFooter from "../test_footer/TestFooter";

const TestLayout = () => {
    return (
        <div className="app">
            <TestHeader />
            <main>
                <Outlet />  
            </main>
            <TestFooter />
        </div>
    );
}

export default TestLayout;