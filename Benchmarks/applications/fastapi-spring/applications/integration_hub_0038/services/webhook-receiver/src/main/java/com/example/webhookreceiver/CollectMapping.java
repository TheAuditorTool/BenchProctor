// SPDX-License-Identifier: Apache-2.0
package com.example.webhookreceiver;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/CollectMapping", name = "CollectMapping")
class CollectMapping {


    @PostMapping(consumes="text/plain")
    public void collectMapping(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = rawBody != null ? rawBody : "";
        String handshake;
        switch (passage.isEmpty() ? '\0' : passage.charAt(0)) {
            case '\uFEFF': handshake = passage.substring(1); break;
            case ' ': case '\t': handshake = passage.strip(); break;
            default: handshake = passage; break;
        }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String caption = destinations.get(handshake);
        if (caption == null) { response.sendError(400, "unknown destination"); return; }
        java.net.URL probeUrl = java.net.URI.create(caption).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
