// SPDX-License-Identifier: Apache-2.0
package com.example.orderapi;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PlaceOrder {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("orders_payload")
        public String value;
        public InboundPayload() {}
    }

    @PostMapping({"/PlaceOrder", "/PlaceOrder/"})
    public void placeOrder(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = inboundPayload.value != null ? inboundPayload.value : "";
        if (!memo.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + memo)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
