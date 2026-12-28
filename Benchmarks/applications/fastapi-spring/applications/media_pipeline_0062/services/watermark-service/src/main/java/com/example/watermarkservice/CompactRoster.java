// SPDX-License-Identifier: Apache-2.0
package com.example.watermarkservice;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
@RequestMapping(path = "/CompactRoster", name = "CompactRoster")
class CompactRoster {


    @GetMapping
    public void compactRoster(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String passage = authorization != null ? authorization : "";
        java.util.Map.Entry<String, Boolean> entry = passage.startsWith("\uFEFF") ? java.util.Map.entry(passage.substring(1), true) : java.util.Map.entry(passage, false);
        String rendition = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        java.net.URI parsed = java.net.URI.create(rendition);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        String probeHost = java.net.URI.create(rendition).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
