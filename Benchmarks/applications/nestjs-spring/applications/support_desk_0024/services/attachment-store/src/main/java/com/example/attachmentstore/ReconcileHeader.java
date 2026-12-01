// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class ReconcileHeader {


    @PostMapping("/ReconcileHeader")
    public void reconcileHeader(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = field != null ? field : "";
        String grievance = summary.replace("\u0000", "");
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(grievance);
        response.getWriter().print(node.path("name").asText());
    }
}
