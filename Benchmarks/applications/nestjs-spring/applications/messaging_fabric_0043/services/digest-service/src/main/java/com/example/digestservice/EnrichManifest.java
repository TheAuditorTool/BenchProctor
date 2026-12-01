// SPDX-License-Identifier: Apache-2.0
package com.example.digestservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.multipart.MultipartFile;

@RestController
class EnrichManifest {

    record FormData(String payload) {}

    @PostMapping(path="/EnrichManifest", consumes="multipart/form-data")
    public void enrichManifest(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = file != null ? file.getOriginalFilename() : "";
        FormData payload = new FormData(caption);
        String bulletin = payload.payload();
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(bulletin);
        response.getWriter().print(node.path("name").asText());
    }
}
