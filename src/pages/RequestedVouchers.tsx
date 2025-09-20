import { useState } from "react";
import SortButton from "../components/buttons/Sort";
import RequestedVoucherCard from "../components/cards/RequestedVoucher";
import CompleteVoucherTaskModal from "../components/modals/CompleteVoucherTask";

export type RequestedVoucher = {
    title: string;
    description: string;
    dateRedeemed: string;
    dateCompleted?: string;
}

export default function RequestedVoucherPage() {
    const [RequestedVoucher, setRequestedVoucher] = useState<RequestedVoucher | null>(null);

    const vouchers = [
        {
            title: "10% Off Groceries",
            description: "Requested at QuickMart Superstore",
            dateRedeemed: "2025-09-01",
            dateCompleted: "2025-09-05",
        },
        {
            title: "Free Coffee",
            description: "Requested at JavaHouse",
            dateRedeemed: "2025-09-03",
        },
        {
            title: "Movie Night Discount",
            description: "Requested at CineWorld",
            dateRedeemed: "2025-09-05",
            dateCompleted: "2025-09-06",
        },
        {
            title: "Spa Relaxation Package",
            description: "Requested at Bliss Spa",
            dateRedeemed: "2025-09-07",
        },
        {
            title: "50% Off Pizza",
            description: "Requested at Domino’s",
            dateRedeemed: "2025-09-10",
            dateCompleted: "2025-09-11",
        },
    ];

    return (
        <div className="page">
            <div className="sort-container">
                <h2>Requested Vouchers</h2>
                <SortButton onSort={() => console.log("sorting")} />
            </div>

            {
                vouchers.map((voucher, index) => (
                    <RequestedVoucherCard
                        key={index}
                        title={voucher.title}
                        description={voucher.description}
                        dateRedeemed={voucher.dateRedeemed}
                        dateCompleted={voucher.dateCompleted}
                        onTaskCompleted={() => setRequestedVoucher(voucher)}
                    />
                ))
            }

            {
                RequestedVoucher && (
                    <CompleteVoucherTaskModal
                        onClose={() => setRequestedVoucher(null)}
                        onCompleteTask={() => {
                            alert("task completed");
                            setRequestedVoucher(null);
                        }}
                    />
                )
            }
        </div>
    );
};
