package com.news.backend.java.service;

import org.springframework.stereotype.Service;
import com.news.backend.java.repository.NewsRepository;

@Service
public class SurveyService {

    private final NewsRepository newsRepository;

    public SurveyService(NewsRepository newsRepository) {
        this.newsRepository = newsRepository;
    }

    public void registerSurvey(String userId, String comment) {
        // アンケートをデータベースに登録する処理を実装
        newsRepository.insertSurvey(userId, comment);
    }
}
