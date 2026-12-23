// SPDX-License-Identifier: Apache-2.0
package com.example.mandateregistry;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class RegisterMandate {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("payments_payload")
        public String value;
        public InboundPayload() {}
    }

    @PostMapping("/RegisterMandate")
    public void registerMandate(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String ledger = inboundPayload.value != null ? inboundPayload.value : "";
        response.getWriter().print("<div>" + ledger + "</div>");
    }
}
