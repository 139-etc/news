package com.news.backend_java.model.code;

public class SearchParameter {
    // ID
    private String id;

    // 大分類
    private String bigCat;

    // 中分類
    private String midCat;
    
    // 小分類
    private String subCat;

    public String getId(){
        return id;
    }

    public void setId(String id){
        this.id = id;
    }

    public String getBigCat(){
        return bigCat;
    }
    public void setBigCat(String bigCat){
        this.bigCat = bigCat;
    }

    public String getMidCat(){
        return midCat;
    }
    public void setMidCat(String midCat){
        this.midCat = midCat;
    }

    public String getSubCat(){
        return subCat;
    }
    public void setSubCat(String subCat){
        this.subCat = subCat;
    }
}
