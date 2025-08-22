// DashboardPage.tsx
import Products from '../../../entities/Products/index.ts';
import React from "react";

const DashboardPage: React.FC = () => {
    const handleCountChange = (id: number, newCount: number) => {
        console.log("Меняем количество:", id, newCount);
    };

    return <Products handleCountChange={handleCountChange} />;
};

export default DashboardPage;
