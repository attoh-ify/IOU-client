import React, { useState } from "react";

type CompleteVoucherTaskModalProps = {
    onClose: () => void;
    onCompleteTask?: (create: CompleteTask) => void;
};

export type CompleteTask = {
    message: string;
    proofImage: string;
}

export default function CompleteVoucherTaskModal({ onClose, onCompleteTask }: CompleteVoucherTaskModalProps) {
    const [message, setMessage] = useState<string>("");
    const [proofImage, setProofImage] = useState<string>("");

    const handleCompleteTask = () => {
        const completedTask: CompleteTask = {
            message,
            proofImage
        }
        onCompleteTask?.(completedTask);
        onClose();
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const fileUrl = URL.createObjectURL(e.target.files[0]);
            setProofImage(fileUrl);
        }
    }

    return (
        <div className="overlay">
            <div className="card">
                <button className="close-btn" onClick={onClose}>X</button>

                <h2>Complete Task</h2>

                <form className="edit-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleCompleteTask();
                    }}
                >
                    <label>
                        Message (optional)
                        <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
                    </label>

                    <label>
                        Prof Image (optional)
                        <input type="file" accept="image/*" onChange={handleFileChange} />
                    </label>

                    <button
                        type="submit"
                        className="btn2"
                    >
                        Done
                    </button>
                </form>
            </div>
        </div>
    )
}