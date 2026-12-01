// SPDX-License-Identifier: Apache-2.0
package com.example.presencehub;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class NormalizeWindow {


    @GET
    @Path("/NormalizeWindow/{pathId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response normalizeWindow(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String synopsis = pathId;
        String transcript;
        if (synopsis.length() > 256) { transcript = synopsis.substring(0, 256); }
        else { transcript = synopsis; }
        String footnote = transcript.matches("^(status|info|list|show)$") ? transcript : "status";
        ProcessBuilder pb = new ProcessBuilder(new String[]{"sh", "-c", "echo " + footnote});
        pb.redirectErrorStream(true);
        pb.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
