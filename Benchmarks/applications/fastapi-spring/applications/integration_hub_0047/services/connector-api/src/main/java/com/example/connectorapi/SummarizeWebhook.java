// SPDX-License-Identifier: Apache-2.0
package com.example.connectorapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class SummarizeWebhook {

    private static String normalize(String v) { return v.strip(); }

    @GetMapping("/SummarizeWebhook")
    public void summarizeWebhook(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = xCustomHeader != null ? xCustomHeader : "";
        String handshake = normalize(subtitle);
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(handshake)) { response.sendError(403); return; }
        String notice = handshake;
        Runtime.getRuntime().exec(new String[]{notice}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
