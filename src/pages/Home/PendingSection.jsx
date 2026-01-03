function PendingSection({ items }) {
    const handleItemClick = (item) => {
        console.log('클릭한 항목:', item)
    }
    return (
        <section>
            <h2>지금 확인 필요한거</h2>

            <ul>
                {items.length === 0 ? (
                    <li>지금 확인할 일이 없네요</li>
                ) : (
                    items.map((item) => (
                        <li key={item.id}
                            onClick={() => handleItemClick(item)}
                        >{item.text}</li>
                    ))
                )}
            </ul>
        </section>
    );
}

export default PendingSection;
