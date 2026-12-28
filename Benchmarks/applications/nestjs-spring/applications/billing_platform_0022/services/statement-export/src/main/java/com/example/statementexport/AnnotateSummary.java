// SPDX-License-Identifier: Apache-2.0
package com.example.statementexport;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class AnnotateSummary {


    @GetMapping({"/AnnotateSummary", "/AnnotateSummary/"})
    public void annotateSummary(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = authorization != null ? authorization : "";
        java.util.Map.Entry<String, Boolean> entry = memo.startsWith("\uFEFF") ? java.util.Map.entry(memo.substring(1), true) : java.util.Map.entry(memo, false);
        String remittance = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(remittance);
        response.getWriter().print(node.path("name").asText());
    }
}
