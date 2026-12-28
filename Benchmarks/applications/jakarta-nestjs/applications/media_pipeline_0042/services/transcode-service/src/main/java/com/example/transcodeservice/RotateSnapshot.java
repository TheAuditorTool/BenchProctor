// SPDX-License-Identifier: Apache-2.0
package com.example.transcodeservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class RotateSnapshot {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response rotateSnapshot(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = java.util.Optional.ofNullable(new java.io.BufferedReader(new java.io.InputStreamReader(java.net.URI.create("https://api.svc.local/data").toURL().openStream())).readLine()).orElse("");
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String rendition = transform.apply(remark);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String montage = destinations.get(rendition);
        if (montage == null) { return Response.status(400).entity("unknown destination").build(); }
        String metricsHost = java.net.URI.create(montage).getHost();
        byte[] metricLine = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket metricsSocket = new java.net.DatagramSocket()) {
            metricsSocket.send(new java.net.DatagramPacket(metricLine, metricLine.length, java.net.InetAddress.getByName(metricsHost), 8125));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
