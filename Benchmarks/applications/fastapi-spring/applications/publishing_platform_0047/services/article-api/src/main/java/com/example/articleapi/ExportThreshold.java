// SPDX-License-Identifier: Apache-2.0
package com.example.articleapi;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@org.springframework.stereotype.Controller
class ExportThreshold {


    @RequestMapping(value = "/ExportThreshold", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void exportThreshold(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String synopsis = multipartField != null ? multipartField : "";
        String byline = java.net.URLDecoder.decode(synopsis, java.nio.charset.StandardCharsets.UTF_8);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String addendum = destinations.get(byline);
        if (addendum == null) { response.sendError(400, "unknown destination"); return; }
        String metricsHost = java.net.URI.create(addendum).getHost();
        byte[] metricLine = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket metricsSocket = new java.net.DatagramSocket()) {
            metricsSocket.send(new java.net.DatagramPacket(metricLine, metricLine.length, java.net.InetAddress.getByName(metricsHost), 8125));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
