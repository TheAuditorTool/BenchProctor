// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class EnrichSummary {


    @POST
    @Path("/EnrichSummary")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichSummary(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = rawBody != null ? rawBody : "";
        byte[] raw = paragraph.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String remittance = new String(raw, java.nio.charset.StandardCharsets.UTF_8);
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(remittance).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String dunning = resolved.toString();
        try (java.io.InputStream dataIn = new java.io.FileInputStream(dunning)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
