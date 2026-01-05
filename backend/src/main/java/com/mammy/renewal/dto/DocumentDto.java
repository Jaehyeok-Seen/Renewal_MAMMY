package com.mammy.renewal.dto;

/**
 * DTO (Data Transfer Object)
 * 백엔드와 프론트엔드가 주고받을 "병원 문서" 데이터의 모양을 정의합니다.
 */
public class DocumentDto {
    private Long id;              // 문서 ID
    private String title;         // 제목 (예: "소아과 진료")
    private String hospitalName;  // 병원 이름
    private String visitDate;     // 방문 날짜
    private String category;      // 카테고리 (진료/처방전/영수증 등)

    // 기본 생성자 (Spring이 JSON을 객체로 변환할 때 필요)
    public DocumentDto() {
    }

    // 모든 필드를 받는 생성자 (데이터 만들 때 편하게)
    public DocumentDto(Long id, String title, String hospitalName, String visitDate, String category) {
        this.id = id;
        this.title = title;
        this.hospitalName = hospitalName;
        this.visitDate = visitDate;
        this.category = category;
    }

    // Getter & Setter (외부에서 데이터를 읽고 쓸 수 있게)
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getHospitalName() {
        return hospitalName;
    }

    public void setHospitalName(String hospitalName) {
        this.hospitalName = hospitalName;
    }

    public String getVisitDate() {
        return visitDate;
    }

    public void setVisitDate(String visitDate) {
        this.visitDate = visitDate;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }
}
