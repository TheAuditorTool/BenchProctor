// SPDX-License-Identifier: Apache-2.0
package com.example.syndicationfeed;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ArchiveReport {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveReport(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = java.util.Optional.ofNullable(System.getenv("PUBLISHING_INPUT_0030")).orElse("");
        String byline;
        if (transcript.length() > 65536) { byline = transcript.substring(0, 65536); }
        else { byline = transcript; }
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(byline)) { return Response.status(403).build(); }
        Runtime.getRuntime().exec(new String[]{byline}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
