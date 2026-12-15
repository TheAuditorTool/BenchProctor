// SPDX-License-Identifier: Apache-2.0
package com.example.streampackager;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class RenderBatch {


    @GetMapping("/RenderBatch")
    public void renderBatch(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String note = origin != null ? origin : "";
        java.util.Map<String, String> fields = java.util.Map.of("value", note);
        String montage = fields.getOrDefault("value", "");
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(montage);
        response.getWriter().print(node.path("name").asText());
    }
}
