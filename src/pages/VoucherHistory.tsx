import { useState } from "react";
import SortButton from "../components/buttons/Sort";
import VoucherHistoryCard from "../components/cards/VoucherHistory";

export type VoucherHistory = {
    title: string;
    description: string;
    dateRequested: string;
    dateCompleted?: string;
}

export default function VoucherHistoryPage() {
    const vouchers = [
        {
            title: "10% Off Groceries",
            description: "Requested at QuickMart Superstore",
            dateRedeemed: "2025-09-01",
            dateCompleted: "2025-09-05",
            dateConfirmed: "2025-09-05",
        },
        {
            title: "Free Coffee",
            description: "Requested at JavaHouse",
            dateRedeemed: "2025-09-03",
            dateCompleted: "2025-09-05",
            dateConfirmed: "2025-09-05",
        },
        {
            title: "Movie Night Discount",
            description: "Requested at CineWorld",
            dateRedeemed: "2025-09-05",
            dateCompleted: "2025-09-06",
            dateConfirmed: "2025-09-06",
        },
        {
            title: "Spa Relaxation Package",
            description: "Requested at Bliss Spa",
            dateRedeemed: "2025-09-07",
            dateCompleted: "2025-09-08",
            dateConfirmed: "2025-09-08",
        },
        {
            title: "50% Off Pizza",
            description: "Requested at Domino’s",
            dateRedeemed: "2025-09-10",
            dateCompleted: "2025-09-11",
            dateConfirmed: "2025-09-11",
        },
    ];

    return (
        <div className="page">
            <div className="sort-container">
                <h2>Voucher History</h2>
                <SortButton onSort={() => console.log("sorting")} />
            </div>

            {
                vouchers.map((voucher, index) => (
                    <VoucherHistoryCard
                        key={index}
                        title={voucher.title}
                        description={voucher.description}
                        dateRedeemed={voucher.dateRedeemed}
                        dateCompleted={voucher.dateCompleted}
                        dateConfirmed={voucher.dateConfirmed}
                    />
                ))
            }
        </div>
    );
};
