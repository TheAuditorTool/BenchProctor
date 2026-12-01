// SPDX-License-Identifier: Apache-2.0
package com.example.reservationservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class CollectSupplier {


    @GetMapping("/CollectSupplier")
    public void collectSupplier(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = java.util.Optional.ofNullable(System.getenv("INVENTORY_INPUT_0018")).orElse("");
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(transcript);
        response.getWriter().print(node.path("name").asText());
    }
}
