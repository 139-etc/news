package com.news.backend_java.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Pattern;

// アンケート画面からの受信（Next.js→Spring Boot）
public record SurveyRequest (
    @NotBlank(message = "ユーザIDは必須です")
    @Size(min = 8, max = 16)
    @Pattern(regexp = "[!-~]{8,16}$",
     message = "ユーザIDは半角英数字と記号のみ使用可能です")
    String userId,
    @NotBlank(message = "アンケート内容は必須です")
    @Size(max = 500, message = "アンケート内容は500文字以内で入力してください")
    String comment
){

}
