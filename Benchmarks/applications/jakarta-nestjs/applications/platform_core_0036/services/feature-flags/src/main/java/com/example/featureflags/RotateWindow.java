// SPDX-License-Identifier: Apache-2.0
package com.example.featureflags;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/RotateWindow")
public class RotateWindow {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response rotateWindow(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String blurb = origin != null ? origin : "";
        java.util.Map<String, String> fields = java.util.Map.of("value", blurb);
        String handshake = fields.getOrDefault("value", "");
        javax.ws.rs.client.Client fetchClient = javax.ws.rs.client.ClientBuilder.newBuilder().property("jersey.config.client.followRedirects", false).build();
        try {
            String upstream = fetchClient.target(handshake).request().get(String.class);
            response.setHeader("X-Fetch-Length", String.valueOf(upstream.length()));
        } finally { fetchClient.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
