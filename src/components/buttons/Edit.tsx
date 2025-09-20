type EditVoucherProps = {
    onEdit: () => void;
}

export default function EditButton({ onEdit }: EditVoucherProps) {
    return <button className="btn" onClick={onEdit}>Edit</button>
}