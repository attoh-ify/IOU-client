type SortProps = {
    onSort: () => void;
}

export default function SortButton({ onSort }: SortProps) {
    return <button className="btn" onClick={onSort}>Sort</button>
}