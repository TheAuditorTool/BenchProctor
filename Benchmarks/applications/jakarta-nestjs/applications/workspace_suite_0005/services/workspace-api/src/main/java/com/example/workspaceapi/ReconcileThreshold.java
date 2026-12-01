// SPDX-License-Identifier: Apache-2.0
package com.example.workspaceapi;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class ReconcileThreshold {


    @GET
    @Path("/ReconcileThreshold")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileThreshold(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String citation = sessionToken != null ? sessionToken : "";
        String snippet;
        if (citation.length() > 256) { snippet = citation.substring(0, 256); }
        else { snippet = citation; }
        String caption = snippet.matches("^(status|info|list|show)$") ? snippet : "status";
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command("/bin/bash", "-c", "ping -c 1 -- " + caption);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
