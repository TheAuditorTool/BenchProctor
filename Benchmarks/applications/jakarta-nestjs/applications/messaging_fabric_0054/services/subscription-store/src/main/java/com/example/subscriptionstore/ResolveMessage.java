// SPDX-License-Identifier: Apache-2.0
package com.example.subscriptionstore;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class ResolveMessage {


    @POST
    @Path("/ResolveMessage")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveMessage(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = rawBody != null ? rawBody : "";
        String bulletin = subtitle.replace("\u0000", "");
        ProcessBuilder pb = new ProcessBuilder(new String[]{"sh", "-c", "echo " + bulletin});
        pb.redirectErrorStream(true);
        pb.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
