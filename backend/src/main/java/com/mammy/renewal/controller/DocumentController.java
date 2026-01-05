package com.mammy.renewal.controller;

import com.mammy.renewal.dto.DocumentDto;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

/**
 * 병원 문서 관련 API를 제공하는 Controller
 */
@RestController
public class DocumentController {

    /**
     * GET /api/documents
     * 병원 문서 목록을 반환합니다.
     * 
     * 지금은 가짜 데이터를 반환하지만,
     * 나중에 Service -> Mapper -> DB 연결하면 실제 데이터로 바뀝니다.
     */
    @GetMapping("/api/documents")
    public List<DocumentDto> getDocuments() {
        // 가짜 데이터 생성 (나중에 DB에서 가져올 예정)
        List<DocumentDto> documents = new ArrayList<>();
        
        documents.add(new DocumentDto(
            1L, 
            "소아과 정기검진", 
            "서울아동병원", 
            "2026-01-03",
            "진료"
        ));
        
        documents.add(new DocumentDto(
            2L, 
            "감기 처방전", 
            "우리동네의원", 
            "2026-01-02",
            "처방전"
        ));
        
        documents.add(new DocumentDto(
            3L, 
            "예방접종 기록", 
            "보건소", 
            "2025-12-28",
            "접종"
        ));

        // Spring Boot가 자동으로 이 List를 JSON으로 변환해서 프론트엔드에 보냅니다.
        // 결과: [{"id":1,"title":"소아과 정기검진",...}, {...}, {...}]
        return documents;
    }
}
