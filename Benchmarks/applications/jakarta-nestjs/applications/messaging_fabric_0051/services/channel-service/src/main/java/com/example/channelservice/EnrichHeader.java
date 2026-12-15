// SPDX-License-Identifier: Apache-2.0
package com.example.channelservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class EnrichHeader {


    @POST
    @Path("/EnrichHeader")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichHeader(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = rawBody != null ? rawBody : "";
        String bulletin;
        try { bulletin = String.valueOf(Integer.parseInt(caption)); }
        catch (NumberFormatException e) { bulletin = caption; }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String summary = destinations.get(bulletin);
        if (summary == null) { return Response.status(400).entity("unknown destination").build(); }
        java.net.URL probeUrl = java.net.URI.create(summary).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
