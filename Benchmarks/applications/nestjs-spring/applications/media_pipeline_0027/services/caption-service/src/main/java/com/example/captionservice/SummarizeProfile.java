// SPDX-License-Identifier: Apache-2.0
package com.example.captionservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;

@RestController
class SummarizeProfile {


    @PostMapping("/SummarizeProfile")
    public void summarizeProfile(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = field != null ? field : "";
        String montage = java.net.URLDecoder.decode(subject, java.nio.charset.StandardCharsets.UTF_8);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String rendition = destinations.get(montage);
        if (rendition == null) { response.sendError(400, "unknown destination"); return; }
        String socketRaw = String.valueOf(rendition);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
