// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class LoadScreening {


    @GetMapping({"/LoadScreening", "/LoadScreening/"})
    public void loadScreening(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = userAgent != null ? userAgent : "";
        String verdict = java.util.Arrays.stream(passage.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(verdict);
        response.getWriter().print(node.path("name").asText());
    }
}
