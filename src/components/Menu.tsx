import { Link } from "react-router-dom";


type MenuProps = {
    isMenuOpen: boolean;
    onClose: () => void;
    avatar1?: string;
    avatar2?: string;
};

export default function Menu({ isMenuOpen, onClose, avatar1, avatar2 }: MenuProps) {
    const Avatar = ({ src, alt, placeholder }: { src?: string; alt: string; placeholder: string }) =>
        src ? (
            <img src={src} alt={alt} className="avatar" />
        ) : (
            <div className="avatar placeholder" aria-hidden>
                {placeholder}
            </div>
        );

    return (
        <div className={`side-menu ${isMenuOpen ? "open" : ""}`} onClick={onClose}>
            <div className="menu-card" onClick={(e) => e.stopPropagation()}>
                <div className="menu-avatars" aria-hidden>
                    <div className="avatar-wrap avatar-wrap-1">
                        <Link to="/profile" onClick={onClose}>
                            <Avatar src={avatar1} alt="Profile 1" placeholder="A" />
                        </Link>
                    </div>
                    <div className="avatar-wrap avatar-wrap-2">
                        <Link to="/profile" onClick={onClose}>
                            <Avatar src={avatar2} alt="Profile 2" placeholder="B" />
                        </Link>
                    </div>
                </div>

                <div className="menu-item"><Link onClick={onClose} to="/">My Vouchers</Link></div>
                <div className="menu-item"><Link onClick={onClose} to="/created">Created Vouchers</Link></div>
                <div className="menu-item"><Link onClick={onClose} to="/redeemed">Redeemed Vouchers</Link></div>
                <div className="menu-item"><Link onClick={onClose} to="/requested">Requested Vouchers</Link></div>
                <div className="menu-item"><Link onClick={onClose} to="/history">Voucher History</Link></div>
            </div>
        </div >
    );
};