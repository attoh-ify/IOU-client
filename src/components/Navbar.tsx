import { FiBell, FiMenu, FiX } from "react-icons/fi";

type NavbarProps = {
    isMenuOpen: boolean;
    onToggleMenu: () => void;
}

export default function Navbar({ isMenuOpen, onToggleMenu }: NavbarProps) {
    return (
        <nav className="navbar">
            <div className="nav-left" onClick={onToggleMenu}>
                <div className={`menu-icon ${isMenuOpen ? "open" : ""}`}>
                    {
                        isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />
                    }
                </div>
            </div>

            <div className="nav-center">
                <h1>I🖤U</h1>
                <span>VOUCHERS</span>
            </div>

            <div className="nav-right" onClick={() => console.log("sup")}>
                <FiBell size={28} />
            </div>
        </nav>
    );
};