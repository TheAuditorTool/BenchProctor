// SPDX-License-Identifier: Apache-2.0
package com.example.reorderservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class PlanReorder {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("inventory_payload")
        public String value;
        public InboundPayload() {}
    }

    @PostMapping({"/PlanReorder", "/PlanReorder/"})
    public void planReorder(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = inboundPayload.value != null ? inboundPayload.value : "";
        String restock = org.owasp.encoder.Encode.forHtml(excerpt);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + restock + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
