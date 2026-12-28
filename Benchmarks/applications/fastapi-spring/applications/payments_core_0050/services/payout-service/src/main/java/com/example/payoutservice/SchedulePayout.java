// SPDX-License-Identifier: Apache-2.0
package com.example.payoutservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/SchedulePayout", name = "SchedulePayout")
class SchedulePayout {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("payments_payload")
        public String value;
        public InboundPayload() {}
    }

    @PostMapping
    public void schedulePayout(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remittance = inboundPayload.value != null ? inboundPayload.value : "";
        String disbursement = remittance.matches("^(plain|markdown|html|text)$") ? remittance : "plain";
        response.getWriter().print("<div>" + disbursement + "</div>");
    }
}
