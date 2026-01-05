package com.mammy.renewal.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    // 간단한 테스트용 API
    // 브라우저에서 http://localhost:8080/api/hello 로 접속하면 실행됨
    @GetMapping("/api/hello")
    public String sayHello() {
        return "Hello, Spring Boot & React World! 오신걸 환영합니다";
    }
}
