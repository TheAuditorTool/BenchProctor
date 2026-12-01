// SPDX-License-Identifier: Apache-2.0
package com.example.templatefiller;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class FillTemplate {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("documents_payload")
        public String value;
        public InboundPayload() {}
    }

    @PostMapping("/FillTemplate")
    public void fillTemplate(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = inboundPayload.value != null ? inboundPayload.value : "";
        String dossier = transcript.matches("^(plain|markdown|html|text)$") ? transcript : "plain";
        response.getWriter().print("<div>" + dossier + "</div>");
    }
}
