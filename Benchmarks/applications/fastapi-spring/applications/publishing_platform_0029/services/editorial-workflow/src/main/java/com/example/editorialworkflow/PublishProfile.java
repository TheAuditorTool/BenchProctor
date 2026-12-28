// SPDX-License-Identifier: Apache-2.0
package com.example.editorialworkflow;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PublishProfile {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @PostMapping(value = {"/PublishProfile", "/PublishProfile/"}, consumes = "application/json")
    public void publishProfile(@RequestBody GraphQLRequest req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tagline = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String byline = tagline.substring(0, Math.min(tagline.length(), 1048576));
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(byline);
        response.getWriter().print(node.path("name").asText());
    }
}
