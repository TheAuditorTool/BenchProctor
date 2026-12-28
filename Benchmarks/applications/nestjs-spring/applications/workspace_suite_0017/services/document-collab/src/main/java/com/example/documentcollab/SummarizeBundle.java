// SPDX-License-Identifier: Apache-2.0
package com.example.documentcollab;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/SummarizeBundle", name = "SummarizeBundle")
class SummarizeBundle {


    @PostMapping(consumes="application/xml")
    public void summarizeBundle(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = xmlBody;
        java.util.Map.Entry<String, Boolean> entry = phrase.startsWith("\uFEFF") ? java.util.Map.entry(phrase.substring(1), true) : java.util.Map.entry(phrase, false);
        String footnote = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String memo = destinations.get(footnote);
        if (memo == null) { response.sendError(400, "unknown destination"); return; }
        String probeHost = java.net.URI.create(memo).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
