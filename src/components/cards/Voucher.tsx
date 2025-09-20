type VoucherProps = {
    title: string;
    description: string;
    count: number;
    isFavourite?: boolean;
    onView: () => void;
}

export default function VoucherCard({ title, description, count, isFavourite, onView }: VoucherProps) {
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

                <div className="voucher-right">
                    <span className="voucher-count">{count}</span>
                    <span className="voucher-star">{isFavourite ? "★" : "☆"}</span>
                </div>
            </div>
            <button className="btn2" onClick={onView}>view</button>
        </div>
    );
};
