// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class UpdateCart {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("orders_payload")
        public String value;
        public InboundPayload() {}
    }

    @PostMapping("/UpdateCart")
    public void updateCart(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = inboundPayload.value != null ? inboundPayload.value : "";
        java.nio.file.Path baseName = java.nio.file.Paths.get(snippet).getFileName();
        String backorder = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(backorder));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
