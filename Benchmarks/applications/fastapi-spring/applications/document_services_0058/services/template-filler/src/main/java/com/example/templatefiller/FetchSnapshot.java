// SPDX-License-Identifier: Apache-2.0
package com.example.templatefiller;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class FetchSnapshot {


    @GetMapping("/FetchSnapshot")
    public void fetchSnapshot(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = userAgent != null ? userAgent : "";
        String addendum;
        try { addendum = String.valueOf(Integer.parseInt(heading)); }
        catch (NumberFormatException e) { addendum = heading; }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(addendum);
        response.getWriter().print(node.path("name").asText());
    }
}
