// SPDX-License-Identifier: Apache-2.0
package com.example.ticketrouter;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class NormalizeEscalation {


    @POST
    @Path("/NormalizeEscalation")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response normalizeEscalation(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String summary = rawBody != null ? rawBody : "";
        byte[] raw = summary.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String grievance = new String(raw, java.nio.charset.StandardCharsets.UTF_8);
        String inquiry = grievance.matches("^(status|info|list|show)$") ? grievance : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + inquiry}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
