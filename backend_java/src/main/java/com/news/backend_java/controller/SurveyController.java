package com.news.backend_java.controller;

import com.news.backend_java.dto.request.SurveyRequest;
import com.news.backend_java.service.SurveyService;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import jakarta.validation.Valid;

@RestController 
@RequestMapping("/api/request")
public class SurveyController {

    private final SurveyService surveyService;

    public SurveyController(
            SurveyService surveyService
    ) {
        this.surveyService = surveyService;
    }

    // アンケートリクエストを用いてアンケート登録処理を行う
    @PostMapping("/survey")
    public ResponseEntity<?> Survey(
            @Valid @RequestBody SurveyRequest request
    ) {

        try {
            // アンケート登録処理を実施
            surveyService.registerSurvey(request.userId(), request.comment());

            return ResponseEntity.ok().build();

        } catch (Exception e) {
            // エラーが発生した場合は、500 Internal Server Errorを返す
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
       }
    }
}
