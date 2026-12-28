// SPDX-License-Identifier: Apache-2.0
package com.example.shareservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class EnrichCheckpoint {


    @POST
    @Path("/EnrichCheckpoint")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichCheckpoint(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = rawBody != null ? rawBody : "";
        String memo = String.join(" ", notice.split("[ \\t]+"));
        String probeHost = java.net.URI.create(memo).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
