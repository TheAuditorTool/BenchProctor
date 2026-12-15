// SPDX-License-Identifier: Apache-2.0
package com.example.uploadgateway;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class CollectBundle {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectBundle(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String footnote = referer != null ? referer : "";
        String montage = String.join(" ", footnote.split("[ \\t]+"));
        Process lookupShell = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream lookupIn = new java.io.PrintStream(lookupShell.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            lookupIn.println("getent passwd -- " + montage);
        }
        lookupShell.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
