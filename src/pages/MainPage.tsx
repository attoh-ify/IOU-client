import { useState } from "react";
import SortButton from "../components/buttons/Sort";
import Voucher from "../components/cards/Voucher";
import RedeemVoucherModal from "../components/modals/RedeemVoucher";

export type Voucher = {
    title: string;
    description: string;
    count: number;
    isFavourite?: boolean;
    icon: string;
}

export default function MainPage() {
    const [selectedVoucher, setSelectedVoucher] = useState<Voucher | null>(null);

    const vouchers: Voucher[] = [
        { title: "Massage", description: "1 hour relaxing massage", count: 5, isFavourite: true, icon: "" },
        { title: "Coffee Date", description: "Free coffee at our favorite spot", count: 3, isFavourite: false, icon: "" },
        { title: "Movie Night", description: "Watch any movie together", count: 7, isFavourite: true, icon: "" },
    ];

    return (
        <div>
            <div className="sort-container">
                <h2>My Vouchers</h2>
                <SortButton onSort={() => console.log("sorting")} />
            </div>
            {
                vouchers.map((voucher, index) => (
                    <Voucher
                        key={index}
                        title={voucher.title}
                        description={voucher.description}
                        count={voucher.count}
                        isFavourite={voucher.isFavourite}
                        onView={() => setSelectedVoucher(voucher)}
                    />
                ))
            }

            {
                selectedVoucher && (
                    <RedeemVoucherModal
                        voucher={selectedVoucher}
                        onClose={() => setSelectedVoucher(null)}
                    />
                )
            }
        </div>
    );
};
