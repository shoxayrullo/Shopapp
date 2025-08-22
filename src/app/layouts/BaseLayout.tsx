import { Outlet } from "react-router-dom";
import TabBar from "../../widgets/TabBar/TabBar";
import './BaseLayout.scss'
import React from "react";

const BaseLayout: React.FC = () => {
    return (
        <div className="base_layout__wrapper">
            <div className="base_layout_tabbar">
                <TabBar />

            </div>

            <div className="base_layout_content">
                <Outlet />
            </div>
        </div>

    );
}

export default BaseLayout;