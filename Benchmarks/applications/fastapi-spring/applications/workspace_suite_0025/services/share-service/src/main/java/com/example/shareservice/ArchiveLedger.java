// SPDX-License-Identifier: Apache-2.0
package com.example.shareservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ArchiveLedger {


    @RequestMapping(path = {"/ArchiveLedger", "/ArchiveLedger/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void archiveLedger(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = multipartField != null ? multipartField : "";
        String summary = java.net.URLDecoder.decode(excerpt, java.nio.charset.StandardCharsets.UTF_8);
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(summary);
        response.getWriter().print(node.path("name").asText());
    }
}
