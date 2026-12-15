// SPDX-License-Identifier: Apache-2.0
package com.example.consentregistry;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;

@RestController
class PublishConsent {


    @RequestMapping(path = {"/PublishConsent", "/PublishConsent/"}, method = RequestMethod.GET)
    public void publishConsent(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = origin != null ? origin : "";
        java.util.Map.Entry<String, Boolean> edge = passage.startsWith("\uFEFF") ? java.util.Map.entry(passage.substring(1), true) : java.util.Map.entry(passage, false);
        String persona = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String excerpt = destinations.get(persona);
        if (excerpt == null) { response.sendError(400, "unknown destination"); return; }
        String socketRaw = String.valueOf(excerpt);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
