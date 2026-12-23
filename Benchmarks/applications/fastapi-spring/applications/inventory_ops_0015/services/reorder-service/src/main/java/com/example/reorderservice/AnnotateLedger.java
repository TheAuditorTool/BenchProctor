// SPDX-License-Identifier: Apache-2.0
package com.example.reorderservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class AnnotateLedger {

    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(path = {"/AnnotateLedger", "/AnnotateLedger/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void annotateLedger(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = file != null ? file.getOriginalFilename() : "";
        String backorder = normalize(snippet);
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(backorder);
        response.getWriter().print(node.path("name").asText());
    }
}
