type RedeemedVoucherProps = {
    title: string;
    description: string;
    dateRedeemed: string;
    dateCompleted?: string;
    onConfirmTaskCompleted: () => void;
}

export default function RedeemedVoucherCard({ title, description, dateRedeemed, dateCompleted, onConfirmTaskCompleted }: RedeemedVoucherProps) {
    return (
        <div className="voucher-wrapper">
            <div className="voucher-card">
                <div className="voucher-left">
                    <div className="voucher-icon"></div>
                    <div className="voucher-text">
                        <h2>{title}</h2>
                        <p>{description}</p>
                    </div>
                </div>

                <div className="voucher-right2">
                    <span className="voucher-date"> Date redeemed: {dateRedeemed}</span>
                    <span className="voucher-date">{dateCompleted ? `Date completed: ${dateCompleted}` : ""}</span>
                    <button className={dateCompleted ? "btn2" : "btn2 pending"} onClick={dateCompleted ? onConfirmTaskCompleted : ()=>{}}>{dateCompleted ? "confirm" : "pending"}</button>
                </div>
            </div>
        </div>
    );
};
