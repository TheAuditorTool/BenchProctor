// SPDX-License-Identifier: Apache-2.0
package com.example.alerttriage;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/AuditSnapshot")
public class AuditSnapshot {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response auditSnapshot(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = referer != null ? referer : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", notice);
        String verdict = sw.toString();
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", verdict), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
