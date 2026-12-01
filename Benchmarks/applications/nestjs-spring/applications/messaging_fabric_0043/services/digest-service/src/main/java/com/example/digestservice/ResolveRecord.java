// SPDX-License-Identifier: Apache-2.0
package com.example.digestservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

@RestController
class ResolveRecord {

    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @PostMapping("/ResolveRecord")
    public void resolveRecord(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = req.payload;
        com.fasterxml.jackson.databind.JsonNode root = new com.fasterxml.jackson.databind.ObjectMapper().readTree(caption);
        String bulletin = root.path("value").asText();
        String note = org.owasp.encoder.Encode.forHtml(bulletin);
        response.getWriter().print("<div>" + note + "</div>");
    }
}
