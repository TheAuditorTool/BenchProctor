// SPDX-License-Identifier: Apache-2.0
package com.example.documentcollab;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PublishRoster {


    @GetMapping({"/PublishRoster", "/PublishRoster/"})
    public void publishRoster(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = referer != null ? referer : "";
        String memo = java.util.Optional.ofNullable(notice).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> notice);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String passage = destinations.get(memo);
        if (passage == null) { response.sendError(400, "unknown destination"); return; }
        java.net.URL probeUrl = java.net.URI.create(passage).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
