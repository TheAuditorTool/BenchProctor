// SPDX-License-Identifier: Apache-2.0
package com.example.syndicationfeed;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ArchiveProfile {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveProfile(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subject = sessionToken != null ? sessionToken : "";
        String byline = java.net.URLDecoder.decode(subject, java.nio.charset.StandardCharsets.UTF_8);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String addendum = destinations.get(byline);
        if (addendum == null) { return Response.status(400).entity("unknown destination").build(); }
        String metricsHost = java.net.URI.create(addendum).getHost();
        byte[] metricLine = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket metricsSocket = new java.net.DatagramSocket()) {
            metricsSocket.send(new java.net.DatagramPacket(metricLine, metricLine.length, java.net.InetAddress.getByName(metricsHost), 8125));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
