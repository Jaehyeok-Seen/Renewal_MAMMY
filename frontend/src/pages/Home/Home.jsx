import { useState, useEffect } from 'react';
import client from '@/shared/api/client';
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
    // 1. useState: 서버에서 받은 데이터(hello)를 저장할 '상태'를 만듭니다.
    const [helloMessage, setHelloMessage] = useState("서버 연결 대기 중...");

    // 2. useEffect: 컴포넌트가 화면에 나타날 때(Mount) 실행될 코드를 적습니다.
    useEffect(() => {
        // Axios를 사용해 백엔드(/api/hello) 호출
        client.get('/hello')
            .then(response => {
                // 성공하면 서버가 준 문자열을 상태에 저장
                setHelloMessage(response.data);
                console.log("백엔드 응답 성공:", response.data);
            })
            .catch(error => {
                // 실패하면 에러 메시지 저장
                console.error("백엔드 연결 실패:", error);
                setHelloMessage("서버 연결 실패 (백엔드가 켜져 있나요?)");
            });
    }, []); // [] 빈 배열은 "처음 한 번만 실행해라"라는 뜻입니다.

    return (
        <div>
            <HomeHeader />

            {/* 학습용: 백엔드 연결 상태 보여주기 */}
            <div style={{ padding: '20px', backgroundColor: '#eef2ff', marginBottom: '20px' }}>
                <h3>🌍 Backend Connection Test</h3>
                <p><strong>서버 응답:</strong> {helloMessage}</p>
            </div>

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


