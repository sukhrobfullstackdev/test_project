import { BrowserRouter, Routes, Route } from "react-router-dom";
import TestLayout from "./components/test_layout/TestLayout";
import TestHome from "./pages/TestHome";

const TestApp = () => {
    return (
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<TestLayout/>}>
                <Route index element={<TestHome/>}/>
            </Route>   
        </Routes>
        
        </BrowserRouter>
    );
}

export default TestApp;