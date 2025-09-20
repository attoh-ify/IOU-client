import { Voucher } from "../../pages/MainPage";

type RedeemVoucherModalProps = {
    voucher: Voucher;
    onClose: () => void;
};

export default function RedeemVoucherModal({ voucher, onClose }: RedeemVoucherModalProps) {
    return (
        <div className="overlay">
            <div className="card">
                <button className="close-btn" onClick={onClose}>X</button>

                <div className="redeem-header">
                    <div className="redeem-icon"></div>
                    <span className="redeem-count">x {voucher.count}</span>
                </div>

                <h2>{voucher.title}</h2>
                <p>{voucher.description}</p>

                <input
                    type="text"
                    placeholder="Add a message"
                    className="redeem-input"
                />

                <button className="btn2">redeem</button>
            </div>
        </div>
    )
}