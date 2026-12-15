// SPDX-License-Identifier: Apache-2.0
package com.example.decisionlog;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class EnrichPolicy {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichPolicy(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String quotation = xCustomHeader != null ? xCustomHeader : "";
        String grievance = String.join(" ", quotation.split("[ \\t]+"));
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(grievance)) { return Response.status(403).build(); }
        String verdict = grievance;
        Process lookupShell = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream lookupIn = new java.io.PrintStream(lookupShell.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            lookupIn.println(verdict);
        }
        lookupShell.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
