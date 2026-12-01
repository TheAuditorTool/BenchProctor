// SPDX-License-Identifier: Apache-2.0
package com.example.promoservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class AuditSummary {


    @GetMapping("/AuditSummary")
    public void auditSummary(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = sessionToken != null ? sessionToken : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : summary.split(",")) { tokens.add(token.trim()); }
        String voucher = String.join(",", tokens);
        java.nio.file.Path baseName = java.nio.file.Paths.get(voucher).getFileName();
        String backorder = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(backorder));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
