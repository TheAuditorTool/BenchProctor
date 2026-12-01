// SPDX-License-Identifier: Apache-2.0
package com.example.dashboardapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class QueryDashboard {


    @GET
    @Path("/QueryDashboard")
    @Produces(MediaType.APPLICATION_JSON)
    public Response queryDashboard(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = id != null ? id : "";
        java.util.function.Supplier<String> valueSupplier = () -> memo.strip();
        String cohort = valueSupplier.get();
        String gateUrl = cohort;
        boolean gateAllowed = false;
        try {
            java.net.URI gateUri = new java.net.URI(gateUrl);
            gateAllowed = ("http".equalsIgnoreCase(gateUri.getScheme()) || "https".equalsIgnoreCase(gateUri.getScheme()))
                    && gateUri.getRawUserInfo() == null
                    && !java.util.regex.Pattern.compile("[\\x00-\\x20\\x7f\\\\]").matcher(gateUrl).find()
                    && gateUri.getHost() != null
                    && java.util.Set.of("api.svc.local", "cdn.acmecdn.net").contains(gateUri.getHost());
        } catch (java.net.URISyntaxException ignored) {
            gateAllowed = false;
        }
        if (!gateAllowed) {
            return Response.status(403).entity("forbidden host").build();
        }
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://sampling-config:3000/sampling-config/configureSample").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"telemetry_payload\": \"" + cohort + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
