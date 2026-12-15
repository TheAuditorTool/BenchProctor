// SPDX-License-Identifier: Apache-2.0
package com.example.fulfillmentservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class AuditPolicy {


    @POST
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response auditPolicy(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snippet = field != null ? field : "";
        String voucher = java.util.Optional.ofNullable(snippet).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> snippet);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String backorder = destinations.get(voucher);
        if (backorder == null) { return Response.status(400).entity("unknown destination").build(); }
        String metricsHost = java.net.URI.create(backorder).getHost();
        byte[] metricLine = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket metricsSocket = new java.net.DatagramSocket()) {
            metricsSocket.send(new java.net.DatagramPacket(metricLine, metricLine.length, java.net.InetAddress.getByName(metricsHost), 8125));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
