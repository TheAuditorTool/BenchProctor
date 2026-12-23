// SPDX-License-Identifier: Apache-2.0
package com.example.decisionlog;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class LoadScreening {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadScreening(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = referer != null ? referer : "";
        String verdict = java.net.URLDecoder.decode(paragraph, java.nio.charset.StandardCharsets.UTF_8);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String grievance = destinations.get(verdict);
        if (grievance == null) { return Response.status(400).entity("unknown destination").build(); }
        javax.ws.rs.client.Client fetchClient = javax.ws.rs.client.ClientBuilder.newBuilder().property("jersey.config.client.followRedirects", false).build();
        try {
            String upstream = fetchClient.target(grievance).request().get(String.class);
            response.setHeader("X-Fetch-Length", String.valueOf(upstream.length()));
        } finally { fetchClient.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
