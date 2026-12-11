package com.news.backend_java.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;

import com.news.backend_java.dto.response.SearchResponse;
import com.news.backend_java.model.code.SearchParameter;
import com.news.backend_java.repository.NewsRepository;

import java.util.List;

@RestController 
@RequestMapping("/api/response")
public class SearchController {

    private final NewsRepository newsRepository;

    public SearchController(NewsRepository newsRepository){
        this.newsRepository = newsRepository;
    }

    @GetMapping("/search")
    public SearchResponse getSearchResponses() {

        // カテゴリと期間のコードを入手
        List<SearchParameter> searchParameter = newsRepository.getSearchParameters();

        // レスポンスに登録
        return new SearchResponse(searchParameter);
    }    
}
