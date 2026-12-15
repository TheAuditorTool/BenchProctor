// SPDX-License-Identifier: Apache-2.0
package com.example.presencehub;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class ReconcileSummary {


    @RequestMapping(path = {"/ReconcileSummary", "/ReconcileSummary/"}, method = RequestMethod.GET)
    public void reconcileSummary(@javax.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = sessionToken != null ? sessionToken : "";
        byte[] hexBytes = new byte[headline.length() / 2];
        for (int hexIdx = 0; hexIdx < hexBytes.length; hexIdx++) {
            hexBytes[hexIdx] = (byte) Integer.parseInt(headline.substring(hexIdx * 2, hexIdx * 2 + 2), 16);
        }
        String heading = new String(hexBytes, java.nio.charset.StandardCharsets.UTF_8);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String footnote = destinations.get(heading);
        if (footnote == null) { response.sendError(400, "unknown destination"); return; }
        String probeHost = java.net.URI.create(footnote).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
