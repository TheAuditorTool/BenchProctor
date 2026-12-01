// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class SummarizeProfile {


    @GET
    @Path("/SummarizeProfile/{pathId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeProfile(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String quotation = pathId;
        String montage;
        if (quotation.length() > 256) { montage = quotation.substring(0, 256); }
        else { montage = quotation; }
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(montage)) { return Response.status(403).build(); }
        String rendition = montage;
        new ProcessBuilder(rendition).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
