package com.news.backend.java.dto.response;

import java.util.List;
import com.news.backend.java.model.code.SearchParameter;

public record SearchResponse(
    List<SearchParameter> searchParameters
) {
}
