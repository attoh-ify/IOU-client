import { useState } from "react";

type CreateVoucherModalProps = {
    onClose: () => void;
    onCreate?: (create: CreateVoucher) => void;
};

export type CreateVoucher = {
    title: string;
    description: string;
    count: number;
    icon?: string;
}

export default function CreateVoucherModal({ onClose, onCreate }: CreateVoucherModalProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [count, setCount] = useState(0);
    const [icon, setIcon] = useState("");

    const handleCreate = () => {
        const createdVoucher: CreateVoucher = {
            title,
            description,
            count,
            icon
        }
        onCreate?.(createdVoucher);
        onClose();
    }

    return (
        <div className="overlay">
            <div className="card">
                <button className="close-btn" onClick={onClose}>X</button>

                <h2>Create Voucher</h2>

                <form className="edit-form" 
                onSubmit={(e) => {
                    e.preventDefault();
                    handleCreate();
                }}
                >
                    <label>
                        Title
                        <input value={title} type="text" onChange={(e) => setTitle(e.target.value)} />
                    </label>

                    <label>
                        Description
                        <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                    </label>

                    <label>
                        Count
                        <input value={count} type="number" onChange={(e) => setCount(e.target.value === "" ? 0 : Number(e.target.value))} />
                    </label>

                    <label>
                        Icon
                        <input type="file" />
                    </label>

                    <button
                        type="submit"
                        className="btn2"
                    >
                        Create
                    </button>
                </form>
            </div>
        </div>
    )
}