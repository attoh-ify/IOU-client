type VoucherHistoryProps = {
    title: string;
    description: string;
    dateRedeemed: string;
    dateCompleted: string;
    dateConfirmed: string;
}

export default function VoucherHistoryCard({ title, description, dateRedeemed, dateCompleted, dateConfirmed }: VoucherHistoryProps) {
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
                    <span className="voucher-date"> Date completed: {dateCompleted}</span>
                    <span className="voucher-date"> Date dateConfirmed: {dateConfirmed}</span>
                </div>
            </div>
        </div>
    );
};
