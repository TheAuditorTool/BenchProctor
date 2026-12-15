// SPDX-License-Identifier: Apache-2.0
package com.example.reconcileservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class PublishReceipt {

    private static final java.util.regex.Pattern INVISIBLE_CHARS = java.util.regex.Pattern.compile("[\u200B-\u200D\u2060]");

    @RequestMapping(path = {"/PublishReceipt", "/PublishReceipt/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void publishReceipt(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = rawBody != null ? rawBody : "";
        String ledger = INVISIBLE_CHARS.matcher(heading).replaceAll("");
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String disbursement = destinations.get(ledger);
        if (disbursement == null) { response.sendError(400, "unknown destination"); return; }
        String probeHost = java.net.URI.create(disbursement).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
