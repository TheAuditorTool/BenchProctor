// SPDX-License-Identifier: Apache-2.0
package com.example.screeningservice;
import org.springframework.web.bind.annotation.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class AuditReport {


    @RequestMapping(value = "/AuditReport", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void auditReport(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String headline = xmlBody;
        String verdict = headline.isEmpty() ? "default" : headline;
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String grievance = destinations.get(verdict);
        if (grievance == null) { response.sendError(400, "unknown destination"); return; }
        String metricsHost = java.net.URI.create(grievance).getHost();
        byte[] metricLine = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket metricsSocket = new java.net.DatagramSocket()) {
            metricsSocket.send(new java.net.DatagramPacket(metricLine, metricLine.length, java.net.InetAddress.getByName(metricsHost), 8125));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
