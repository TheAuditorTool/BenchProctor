// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class ScoreRisk {

    private static class InboundPayload {
        @com.fasterxml.jackson.annotation.JsonProperty("risk_payload")
        public String value;
        public InboundPayload() {}
    }

    @PostMapping("/ScoreRisk")
    public void scoreRisk(@RequestBody InboundPayload inboundPayload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = inboundPayload.value != null ? inboundPayload.value : "";
        String grievance = caption.matches("^(config|data|index|schema)$") ? caption : "config";
        Files.write(Paths.get("/var/uploads/" + grievance), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
