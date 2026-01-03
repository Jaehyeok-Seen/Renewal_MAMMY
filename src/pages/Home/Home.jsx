import PendingSection from "./PendingSection"

const pendingItems = [
    {
        id: 1,
        text: "복약이 완료되지 않은 기록 1건",
        type: "MEDICATION"
    },
    {
        id: 2,
        text: "보험 청구 안 한 의료비 2건",
        type: "CLAIM"
    },
    {
        id: 3,
        text: "정리되지 않은 병원 문서 1건",
        type: "DOCUMENT"
    },
];

function Home() {
    return (
        <div>
            <h1>Home 홈화면</h1>

            <PendingSection items={pendingItems} />

            <section>
                <h2>최근 기록</h2>
            </section>

            <section>
                <h2>요즘 많이 보는 이야기</h2>
            </section>
        </div>
    );
}

export default Home;


