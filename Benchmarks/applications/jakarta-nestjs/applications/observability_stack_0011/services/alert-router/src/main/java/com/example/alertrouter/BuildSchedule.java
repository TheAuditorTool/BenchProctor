// SPDX-License-Identifier: Apache-2.0
package com.example.alertrouter;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@Path("/")
public class BuildSchedule {


    @GET
    @Path("/BuildSchedule")
    @Produces(MediaType.APPLICATION_JSON)
    public Response buildSchedule(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = origin != null ? origin : "";
        java.util.Properties container = new java.util.Properties();
        container.setProperty("value", caption);
        String gauge = container.getProperty("value", "");
        java.net.URI parsed = java.net.URI.create(gauge);
        String parsedHost = parsed.getHost() == null ? "" : parsed.getHost();
        if (!parsedHost.matches("^(api\\.svc\\.local|cdn\\.acmecdn\\.net)$")) { return Response.status(403).build(); }
        String cohort = gauge;
        String socketRaw = String.valueOf(cohort);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
