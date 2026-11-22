package com.news.backend_java.repository;

import org.apache.ibatis.annotations.Mapper;

@Mapper 
public interface NewsRepository {

    // アンケートをデータベースに保存するメソッド
    void insertSurvey(String userId, String comment);
}
