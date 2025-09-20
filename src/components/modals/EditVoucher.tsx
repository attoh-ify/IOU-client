import { useState } from "react";
import { CreatedVoucher } from "../../pages/CreatedVouchers";

type EditVoucherModalProps = {
    voucher: CreatedVoucher;
    onClose: () => void;
    onSave?: (updated: EditVoucher) => void;
};

export type EditVoucher = {
    description: string;
    incrementCount: number;
    icon?: string;
}

export default function EditCaEditVoucherModalrd({ voucher, onClose, onSave }: EditVoucherModalProps) {
    const [description, setDescription] = useState(voucher.description);
    const [incrementCount, setIncrementCount] = useState(0);
    const [icon, setIcon] = useState(voucher.icon);

    const handleSave = () => {
        const updatedVoucher: EditVoucher = {
            description,
            incrementCount,
            icon: icon || (voucher as any).icon,
        }
        onSave?.(updatedVoucher);
        onClose();
    }

    return (
        <div className="overlay">
            <div className="card">
                <button className="close-btn" onClick={onClose}>X</button>

                <h2>Edit Voucher</h2>
                <p><b>Title</b>: {voucher.title}</p>

                <form className="edit-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleSave();
                    }}
                >
                    <label>
                        Description
                        <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                    </label>

                    <label>
                        Add more vouchers
                        <div className="count-controls">
                            <button
                                type="button"
                                onClick={() => setIncrementCount((c) => Math.max(0, c - 1))}
                            >
                                -
                            </button>
                            <span>{incrementCount}</span>
                            <button
                                type="button"
                                onClick={() => setIncrementCount((c) => c + 1)}
                            >
                                +
                            </button>
                        </div>
                    </label>

                    <label>
                        Icon
                        <input type="file" />
                    </label>

                    <button
                        type="submit"
                        className="btn2"
                    >
                        Save
                    </button>
                </form>
            </div>
        </div>
    )
}