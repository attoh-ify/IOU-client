import { useState } from "react";
import SortButton from "../components/buttons/Sort";
import CreateButton from "../components/buttons/Create";
import CreatedVoucherCard from "../components/cards/CreatedVoucher";
import EditVoucherModal from "../components/modals/EditVoucher";
import CreateVoucherModal from "../components/modals/CreateVoucher";

export type CreatedVoucher = {
    title: string;
    description: string;
    count: number;
    icon: string;
}

export default function CreateVoucherPage() {
    const [editVoucher, setEditVoucher] = useState<CreatedVoucher | null>(null);
    const [createVoucher, setCreateVoucher] = useState<boolean>(false);

    const vouchers = [
        { title: "Massage", description: "1 hour relaxing massage", count: 5, icon: "icon1" },
        { title: "Coffee Date", description: "Free coffee at our favorite spot", count: 3, icon: "icon2" },
        { title: "Movie Night", description: "Watch any movie together", count: 7, icon: "icon3" },
    ];
    return (
        <div>
            <div className="sort-container">
                <CreateButton onCreate={() => setCreateVoucher(true)} />
                <SortButton onSort={() => alert("sorting")} />
            </div>

            {
                vouchers.map((voucher, index) => (
                    <CreatedVoucherCard
                        key={index}
                        title={voucher.title}
                        description={voucher.description}
                        count={voucher.count}
                        onEdit={() => setEditVoucher(voucher)}
                    />
                ))
            }

            {
                editVoucher && (
                    <EditVoucherModal
                        voucher={editVoucher}
                        onClose={() => setEditVoucher(null)}
                    />
                )
            }

            {
                createVoucher && (
                    <CreateVoucherModal
                        onClose={() => setCreateVoucher(false)}
                    />
                )
            }
        </div>
    );
};
