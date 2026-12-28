// SPDX-License-Identifier: Apache-2.0
package com.example.syndicationfeed;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class CompactBatch {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response compactBatch(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = java.util.Optional.ofNullable(System.getenv("PUBLISHING_INPUT_0030")).orElse("");
        String byline = java.util.Optional.ofNullable(transcript).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> transcript);
        Process lookupShell = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream lookupIn = new java.io.PrintStream(lookupShell.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            lookupIn.println("getent passwd -- " + byline);
        }
        lookupShell.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
