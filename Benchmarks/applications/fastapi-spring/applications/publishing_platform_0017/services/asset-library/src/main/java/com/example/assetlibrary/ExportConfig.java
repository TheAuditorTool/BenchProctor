// SPDX-License-Identifier: Apache-2.0
package com.example.assetlibrary;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ExportConfig {


    @RequestMapping(path = {"/ExportConfig", "/ExportConfig/"}, method = RequestMethod.GET)
    public void exportConfig(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = java.util.Optional.ofNullable(new java.io.BufferedReader(new java.io.InputStreamReader(java.net.URI.create("https://api.svc.local/data").toURL().openStream())).readLine()).orElse("");
        String addendum;
        switch (summary.isEmpty() ? '\0' : summary.charAt(0)) {
            case '\uFEFF': addendum = summary.substring(1); break;
            case ' ': case '\t': addendum = summary.strip(); break;
            default: addendum = summary; break;
        }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(addendum);
        response.getWriter().print(node.path("name").asText());
    }
}
