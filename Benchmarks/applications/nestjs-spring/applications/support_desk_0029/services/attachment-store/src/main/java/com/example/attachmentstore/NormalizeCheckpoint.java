// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class NormalizeCheckpoint {


    @GetMapping("/NormalizeCheckpoint")
    public void normalizeCheckpoint(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = id != null ? id : "";
        String inquiry = java.net.URLDecoder.decode(transcript, java.nio.charset.StandardCharsets.UTF_8);
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(inquiry);
        response.getWriter().print(node.path("name").asText());
    }
}
