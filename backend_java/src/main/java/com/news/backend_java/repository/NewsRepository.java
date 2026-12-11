package com.news.backend_java.repository;

import org.apache.ibatis.annotations.Mapper;
import java.util.List;
import com.news.backend_java.model.code.SearchParameter;

@Mapper 
public interface NewsRepository {

    // アンケートをデータベースに保存する
    void insertSurvey(String userId, String comment);

    // ニュース検索画面の分類のコードを取得
    List<SearchParameter> getSearchParameters();

}
