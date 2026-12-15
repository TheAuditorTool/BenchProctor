// SPDX-License-Identifier: Apache-2.0
package com.example.templateservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class PruneReceipt {


    @GetMapping("/PruneReceipt")
    public void pruneReceipt(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String transcript = sessionToken != null ? sessionToken : "";
        String bulletin = String.format("%.65536s", transcript);
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(bulletin)) { response.sendError(403); return; }
        String caption = bulletin;
        Runtime.getRuntime().exec(new String[]{caption}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
