import PendingSection from "./PendingSection"
import Section from "./Section"
import HomeHeader from "./HomeHeader"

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
            <HomeHeader />

            <PendingSection items={pendingItems} />

            <Section title="최근 기록">
                <p>여기에 최근 병원/문서 기록이 들어갈 예정</p>
            </Section>

            <Section title="요즘 많이 보는 이야기">
                <p>여기에 최근 병원/문서 기록이 들어갈 예정</p>
            </Section>
        </div>
    );
}

export default Home;


