import { useState } from "react";
import SortButton from "../components/buttons/Sort";
import RedeemedVoucherCard from "../components/cards/RedeemedVoucher";

export type RedeemedVoucher = {
    title: string;
    description: string;
    dateRedeemed: string;
    dateCompleted?: string;
}

export default function RedeemedVoucherPage() {
    const [redeemedVoucher, setRedeemedVoucher] = useState<RedeemedVoucher | null>(null);
    const [passwordModalOpen, setPasswordModalOpen] = useState(false);

    const vouchers = [
        {
            title: "10% Off Groceries",
            description: "Redeemed at QuickMart Superstore",
            dateRedeemed: "2025-09-01",
            dateCompleted: "2025-09-05",
        },
        {
            title: "Free Coffee",
            description: "Redeemed at JavaHouse",
            dateRedeemed: "2025-09-03",
        },
        {
            title: "Movie Night Discount",
            description: "Redeemed at CineWorld",
            dateRedeemed: "2025-09-05",
            dateCompleted: "2025-09-06",
        },
        {
            title: "Spa Relaxation Package",
            description: "Redeemed at Bliss Spa",
            dateRedeemed: "2025-09-07",
        },
        {
            title: "50% Off Pizza",
            description: "Redeemed at Domino’s",
            dateRedeemed: "2025-09-10",
            dateCompleted: "2025-09-11",
        },
    ];

    return (
        <div className="page">
            <div className="sort-container">
                <h2>Redeemed Vouchers</h2>
                <SortButton onSort={() => console.log("sorting")} />
            </div>

            {
                vouchers.map((voucher, index) => (
                    <RedeemedVoucherCard
                        key={index}
                        title={voucher.title}
                        description={voucher.description}
                        dateRedeemed={voucher.dateRedeemed}
                        dateCompleted={voucher.dateCompleted}
                        onConfirmTaskCompleted={() => {
                            setRedeemedVoucher(voucher);
                            setPasswordModalOpen(true);
                            alert("Please confirm password to complete the task.");
                        }}
                    />
                ))
            }

            {/* Password confirmation */}
            {/* {
                redeemedVoucher && (
                    <CompleteVoucherTaskModal
                        onClose={() => setRedeemedVoucher(null)}
                        onCompleteTask={() => {
                            alert("task completed");
                            setRedeemedVoucher(null);
                        }}
                    />
                )
            } */}
        </div>
    );
};
