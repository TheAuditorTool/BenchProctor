// SPDX-License-Identifier: Apache-2.0
package com.example.pricingservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@RestController
class FormatSchedule {


    @PostMapping(value = {"/FormatSchedule", "/FormatSchedule/"}, consumes = "multipart/form-data")
    public void formatSchedule(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = multipartField != null ? multipartField : "";
        String backorder;
        switch (heading.isEmpty() ? '\0' : heading.charAt(0)) {
            case '\uFEFF': backorder = heading.substring(1); break;
            case ' ': case '\t': backorder = heading.strip(); break;
            default: backorder = heading; break;
        }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String voucher = destinations.get(backorder);
        if (voucher == null) { response.sendError(400, "unknown destination"); return; }
        String metricsHost = java.net.URI.create(voucher).getHost();
        byte[] metricLine = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket metricsSocket = new java.net.DatagramSocket()) {
            metricsSocket.send(new java.net.DatagramPacket(metricLine, metricLine.length, java.net.InetAddress.getByName(metricsHost), 8125));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
