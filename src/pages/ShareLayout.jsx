import { Outlet, useNavigation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Loading from "../components/Loading";
import Sidebar from "../components/Sidebar";
import { useState } from "react";

const ShareLayout = () => {
    const [showSidebar, setShowSidebar] = useState(false);
    const navigation = useNavigation();

    if (navigation.state === "loading") {
        return <Loading />;
    }

    return (
        <>
            <Sidebar
                showSidebar={showSidebar}
                setShowSidebar={setShowSidebar}
            />
            <Navbar setShowSidebar={setShowSidebar} />
            <Outlet />
        </>
    );
};

export default ShareLayout;
