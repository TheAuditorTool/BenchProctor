// SPDX-License-Identifier: Apache-2.0
package com.example.checkoutgateway;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class RotateDigest {


    @GetMapping("/RotateDigest")
    public void rotateDigest(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = xCustomHeader != null ? xCustomHeader : "";
        java.util.Properties holder = new java.util.Properties();
        holder.setProperty("value", transcript);
        String backorder = holder.getProperty("value", "");
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(backorder);
        response.getWriter().print(node.path("name").asText());
    }
}
