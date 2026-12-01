// SPDX-License-Identifier: Apache-2.0
package com.example.rollbackservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class VerifyHeader {


    @POST
    @Path("/VerifyHeader")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response verifyHeader(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String synopsis = rawBody != null ? rawBody : "";
        String summary;
        if (synopsis.length() > 256) { summary = synopsis.substring(0, 256); }
        else { summary = synopsis; }
        if (!summary.matches("^[a-zA-Z0-9_.%]+$")) { return Response.status(400).build(); }
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + summary}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
