// SPDX-License-Identifier: Apache-2.0
package com.example.riskapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class VerifyDigest {


    @GET
    @Path("/VerifyDigest/{pathId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response verifyDigest(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String headline = pathId;
        String verdict = java.net.URLDecoder.decode(headline, java.nio.charset.StandardCharsets.UTF_8);
        new ProcessBuilder("echo", verdict).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
