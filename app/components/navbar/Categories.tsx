'use client';

import Container from "@/app/components/Container";
import CategoryBox from "@/app/components/CategoryBox";
import { usePathname, useSearchParams } from "next/navigation";

// Використовуємо найнадійніший набір іконок (FontAwesome), щоб уникнути помилок
import { 
    FaWarehouse,  // Гараж/Критий
    FaBolt,       // Електро
    FaShieldAlt,  // Охорона
    FaCar,        // Звичайне авто
    FaTruck,      // Велике авто
    FaCity,       // Центр
    FaUmbrella,   // Критий/Навіс
    FaClock,      // 24/7
    FaHome        // Приватний сектор
} from "react-icons/fa";

export const categories = [
    {
        label: 'Underground',
        icon: FaWarehouse,
        description: 'This spot is in an underground parking lot.'
    },
    {
        label: 'Garage',
        icon: FaHome, 
        description: 'A private enclosed garage.'
    },
    {
        label: 'EV Charging',
        icon: FaBolt,
        description: 'This spot has electric vehicle charging.'
    },
    {
        label: 'Secured',
        icon: FaShieldAlt,
        description: 'This spot has security cameras or guards.'
    },
    {
        label: 'Large/Van',
        icon: FaTruck,
        description: 'Suitable for large SUVs and Vans.'
    },
    {
        label: 'City Center',
        icon: FaCity,
        description: 'Located in the heart of the city.'
    },
    {
        label: 'Covered',
        icon: FaUmbrella,
        description: 'Covered spot, protected from rain and sun.'
    },
    {
        label: '24/7',
        icon: FaClock,
        description: 'Access is available 24 hours a day.'
    },
    {
        label: 'Private',
        icon: FaCar,
        description: 'A private driveway or residential area.'
    },
];

const Categories = () => {
    const params = useSearchParams();
    const category = params?.get('category');
    const pathname = usePathname();

    const isMainPage = pathname === '/';

    if (!isMainPage) {
        return null;
    }

    return (
        <Container>
            <div className="pt-4 flex flex-row items-center justify-between overflow-x-auto">
                {categories.map((item) => (
                    <CategoryBox
                        key={item.label}
                        label={item.label}
                        selected={category === item.label}
                        icon={item.icon}
                    />
                ))}
            </div>
        </Container>
    );
}

export default Categories;