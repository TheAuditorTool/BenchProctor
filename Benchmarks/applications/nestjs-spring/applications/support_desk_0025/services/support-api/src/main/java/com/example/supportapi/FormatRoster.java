// SPDX-License-Identifier: Apache-2.0
package com.example.supportapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class FormatRoster {


    @GetMapping("/FormatRoster")
    public void formatRoster(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = origin != null ? origin : "";
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", heading));
        String grievance = options.get("value");
        String inquiry = grievance.matches("^(config|data|index|schema)$") ? grievance : "config";
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + inquiry), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
