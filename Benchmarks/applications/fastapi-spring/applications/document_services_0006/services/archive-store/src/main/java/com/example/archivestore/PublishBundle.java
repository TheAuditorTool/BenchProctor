// SPDX-License-Identifier: Apache-2.0
package com.example.archivestore;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class PublishBundle {


    @RequestMapping(path = {"/PublishBundle", "/PublishBundle/"}, method = RequestMethod.GET)
    public void publishBundle(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = authorization != null ? authorization : "";
        String addendum;
        try { addendum = new String(java.util.Base64.getDecoder().decode(memo), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { addendum = memo; }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String dossier = destinations.get(addendum);
        if (dossier == null) { response.sendError(400, "unknown destination"); return; }
        String metricsHost = java.net.URI.create(dossier).getHost();
        byte[] metricLine = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket metricsSocket = new java.net.DatagramSocket()) {
            metricsSocket.send(new java.net.DatagramPacket(metricLine, metricLine.length, java.net.InetAddress.getByName(metricsHost), 8125));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
