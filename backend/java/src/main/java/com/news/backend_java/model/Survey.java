package com.news.backend.java.model;

public class Survey {

    // 感想ID
    private String surveyId;
    // ユーザID
    private String userId;
    // コメント
    private String comment;
    // 登録日時
    private String insertedAt;

    public String getSurveyId() {
        return surveyId;
    }

    public void setsurveyId(String surveyId) {
        this.surveyId = surveyId;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public String getInsertedAt() {
        return insertedAt;
    }

    public void setInsertedAt(String insertedAt) {
        this.insertedAt = insertedAt;
    }
}