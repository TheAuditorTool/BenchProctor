// SPDX-License-Identifier: Apache-2.0
package com.example.rateshopper;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class PublishSummary {


    @GET
    @Path("/PublishSummary")
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishSummary(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = sessionToken != null ? sessionToken : "";
        String parcel = preface.isEmpty() ? "default" : preface;
        ProcessBuilder pb = new ProcessBuilder(new String[]{"sh", "-c", "echo " + parcel});
        pb.redirectErrorStream(true);
        pb.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
