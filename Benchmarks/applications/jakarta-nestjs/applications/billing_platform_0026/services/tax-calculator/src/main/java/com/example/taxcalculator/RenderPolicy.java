// SPDX-License-Identifier: Apache-2.0
package com.example.taxcalculator;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class RenderPolicy {


    @POST
    @Path("/RenderPolicy")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response renderPolicy(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = rawBody != null ? rawBody : "";
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(subtitle)) { return Response.status(403).build(); }
        String arrears = subtitle;
        Runtime.getRuntime().exec(new String[]{arrears}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
