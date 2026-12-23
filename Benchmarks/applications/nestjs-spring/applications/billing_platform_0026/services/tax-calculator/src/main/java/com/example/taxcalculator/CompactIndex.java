// SPDX-License-Identifier: Apache-2.0
package com.example.taxcalculator;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

@RestController
class CompactIndex {

    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @PostMapping({"/CompactIndex", "/CompactIndex/"})
    public void compactIndex(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = req.payload;
        java.util.Map.Entry<String, Boolean> tuple = subtitle.startsWith("\uFEFF") ? java.util.Map.entry(subtitle.substring(1), true) : java.util.Map.entry(subtitle, false);
        String remittance = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(remittance);
        response.getWriter().print(node.path("name").asText());
    }
}
