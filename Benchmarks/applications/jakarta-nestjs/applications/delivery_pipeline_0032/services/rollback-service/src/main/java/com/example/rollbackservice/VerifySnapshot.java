// SPDX-License-Identifier: Apache-2.0
package com.example.rollbackservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class VerifySnapshot {

    private static String normalize(String v) { return v.strip(); }

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response verifySnapshot(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = userAgent != null ? userAgent : "";
        String summary = normalize(note);
        if (!summary.matches("^[a-zA-Z0-9_.%]+$")) { return Response.status(400).build(); }
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + summary}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
