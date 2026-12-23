// SPDX-License-Identifier: Apache-2.0
package com.example.decisionlog;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class AnnotateSummary {

    private static String normalize(String v) { return v.strip(); }

    @RequestMapping(value = "/AnnotateSummary", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void annotateSummary(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = xmlBody;
        String verdict = normalize(notice);
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(verdict);
        response.getWriter().print(node.path("name").asText());
    }
}
