// SPDX-License-Identifier: Apache-2.0
package com.example.taxcalculator;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@RestController
class CompactThreshold {


    @GetMapping({"/CompactThreshold", "/CompactThreshold/"})
    public void compactThreshold(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subtitle = origin != null ? origin : "";
        String remittance = subtitle.isEmpty() ? "default" : subtitle;
        java.net.URI parsed = java.net.URI.create(remittance);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        String metricsHost = java.net.URI.create(remittance).getHost();
        byte[] metricLine = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket metricsSocket = new java.net.DatagramSocket()) {
            metricsSocket.send(new java.net.DatagramPacket(metricLine, metricLine.length, java.net.InetAddress.getByName(metricsHost), 8125));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
