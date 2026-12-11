package com.news.backend_java.dto.response;

import java.util.List;
import com.news.backend_java.model.code.SearchParameter;

public record SearchResponse(
    List<SearchParameter> searchParameters
) {
}
