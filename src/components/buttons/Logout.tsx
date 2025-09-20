type LogoutProps = {
    onLogout: () => void;
}

export default function LogoutButton({ onLogout }: LogoutProps) {
    return <button className="btn" onClick={onLogout}>Logout</button>
}