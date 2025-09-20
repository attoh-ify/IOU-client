import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

type LayoutProps = {
    isMenuOpen: boolean;
    onToggleMenu: () => void;
}

export default function Layout({ isMenuOpen, onToggleMenu }: LayoutProps) {
    return (
        <div>
            <Navbar
                isMenuOpen={isMenuOpen}
                onToggleMenu={onToggleMenu}
            />
            <Outlet />
        </div>
    )
}