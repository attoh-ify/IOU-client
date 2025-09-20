import { useState } from "react";
import LogoutButton from "../components/buttons/Logout";
import EditButton from "../components/buttons/Edit";

export default function Profile() {
    const [user1] = useState({ name: "Still 22", age: 22, note: "Everything" });
    const [user2] = useState({ name: "Little potatoe", age: 18, note: "Your strength" });

    return (
        <div>
            <div className="sort-container">
                <EditButton onEdit={() => console.log("")} />
                <LogoutButton onLogout={() => console.log("")} />
            </div>
            <div className="profile-page">

                <div className="avatar-container">
                    <div className="circle left"></div>
                    <div className="heart">🖤</div>
                    <div className="circle right"></div>
                </div>

                <div className="profile-info">
                    <div className="left-info">
                        <p>{user1.name}</p>
                        <p>{user1.age}</p>
                        <p>{user1.note}</p>
                    </div>

                    <div className="curly-divider">
                        <svg viewBox="0 0 100 300" preserveAspectRatio="none">
                            <path
                                className="curly-path"
                                d="M50 0 
                                Q 90 25 50 50 
                                Q 10 75 50 100 
                                Q 90 125 50 150 
                                Q 10 175 50 200 
                                Q 90 225 50 250 
                                Q 10 275 50 300"
                                fill="none"
                                stroke="black"
                                strokeWidth="4"
                            />
                        </svg>
                    </div>

                    <div className="right-info">
                        <p>{user2.name}</p>
                        <p>{user2.age}</p>
                        <p>{user2.note}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
