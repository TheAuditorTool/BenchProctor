// SPDX-License-Identifier: Apache-2.0
package com.example.refundservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/MergeDunning", name = "MergeDunning")
class MergeDunning {


    @GetMapping
    public void mergeDunning(HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snippet = java.util.Optional.ofNullable(new java.io.BufferedReader(new java.io.InputStreamReader(java.net.URI.create("https://api.svc.local/data").toURL().openStream())).readLine()).orElse("");
        java.util.Map.Entry<String, Boolean> pair = snippet.startsWith("\uFEFF") ? java.util.Map.entry(snippet.substring(1), true) : java.util.Map.entry(snippet, false);
        String arrears = pair.getValue() ? pair.getKey().strip() : pair.getKey();
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String remittance = destinations.get(arrears);
        if (remittance == null) { response.sendError(400, "unknown destination"); return; }
        java.net.URL probeUrl = java.net.URI.create(remittance).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
