// SPDX-License-Identifier: Apache-2.0
package com.example.connectorapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@RestController
class NormalizeMapping {


    @GetMapping("/NormalizeMapping")
    public void normalizeMapping(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = origin != null ? origin : "";
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : subtitle.split(",")) { tokens.add(token.trim()); }
        String handshake = String.join(",", tokens);
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(handshake)) { response.sendError(403); return; }
        String notice = "/var/app/data/" + handshake;
        Files.delete(Paths.get(notice));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
