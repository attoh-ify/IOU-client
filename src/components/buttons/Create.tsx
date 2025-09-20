type CreateVoucherProps = {
    onCreate: () => void;
}

export default function CreateButton({ onCreate }: CreateVoucherProps) {
    return <button className="btn" onClick={onCreate}>Create</button>
}