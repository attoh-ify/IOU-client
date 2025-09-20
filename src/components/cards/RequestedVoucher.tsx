type RequestedVoucherProps = {
    title: string;
    description: string;
    dateRedeemed: string;
    dateCompleted?: string;
    onTaskCompleted: () => void;
}

export default function RequestedVoucherCard({ title, description, dateRedeemed, dateCompleted, onTaskCompleted }: RequestedVoucherProps) {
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
                    <button className={dateCompleted ? "btn2 pending" : "btn2"} onClick={dateCompleted ? ()=>{} : onTaskCompleted}>{dateCompleted ? "awaiting confirmation" : "done"}</button>
                </div>
            </div>
        </div>
    );
};
