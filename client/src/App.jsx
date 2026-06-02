import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import Scheduler from "./pages/Scheduler";
import Accounts from "./pages/Accounts";
import AIComposer from "./pages/AiComposer";
import Dashbord from "./pages/Dashbord";

export default function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route element={<Layout />}>
                    <Route path="/scheduler" element={<Scheduler />} />
                    <Route path="/accounts" element={<Accounts />} />
                    <Route path="/ai-composer" element={<AIComposer />} />
                    <Route path="/dashboard" element={<Dashbord />} />
                </Route>
            </Routes>
        </>
    );
}
