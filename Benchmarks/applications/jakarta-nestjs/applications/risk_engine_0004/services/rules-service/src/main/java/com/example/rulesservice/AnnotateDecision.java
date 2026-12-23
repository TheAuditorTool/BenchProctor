// SPDX-License-Identifier: Apache-2.0
package com.example.rulesservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class AnnotateDecision {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response annotateDecision(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = referer != null ? referer : "";
        String grievance = java.net.URLDecoder.decode(subtitle, java.nio.charset.StandardCharsets.UTF_8);
        String probeHost = java.net.URI.create(grievance).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
