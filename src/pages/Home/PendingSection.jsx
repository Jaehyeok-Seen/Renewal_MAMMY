import { useState } from 'react'

function PendingSection({ items }) {
    const [selectedIds, setSelectedIds] = useState([]);
    const handleItemClick = (item) => {
        if (selectedIds.includes(item.id)) {
            setSelectedIds(selectedIds.filter((id) => id !== item.id));
        } else {
            setSelectedIds([...selectedIds, item.id]);
        }
        console.log('클릭한 항목:', item)

    }
    const selectedItems = items.filter((item) =>
        selectedIds.includes(item.id)
    )
    const selectedTypes = selectedItems.map((item) => item.type);

    return (
        <section>
            <p>selectedTypes: {JSON.stringify(selectedTypes)}</p>

            {selectedTypes.includes("CLAIM") && (
                <p>👉 보험 청구 준비하기</p>
            )}

            {selectedTypes.includes("MEDICATION") && (
                <p>👉 복약 체크하러 가기</p>
            )}

            {selectedTypes.includes("DOCUMENT") && (
                <p>👉 문서 정리하기</p>
            )}

            <h2>지금 확인 필요한거</h2>
            <p>선택된 항목 ids: {selectedIds.length > 0 ?
                selectedIds.map(id => `${id}번`).join(', ') :
                "아무것도 선택되지 않음"}</p>
            <p>선택된 항목의 개수: {selectedIds.length}</p>
            <ul>
                {items.length === 0 ? (
                    <li>지금 확인할 일이 없네요</li>
                ) : (
                    items.map((item) => (
                        <li key={item.id}
                            onClick={() => handleItemClick(item)}
                        >
                            {selectedIds.includes(item.id) ? "✅ " : ""}
                            {item.text}
                        </li>
                    ))
                )}
            </ul>
        </section>
    );
}
export default PendingSection;
