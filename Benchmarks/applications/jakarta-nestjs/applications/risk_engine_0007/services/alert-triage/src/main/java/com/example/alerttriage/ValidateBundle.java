// SPDX-License-Identifier: Apache-2.0
package com.example.alerttriage;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@Path("/")
public class ValidateBundle {


    @POST
    @Path("/ValidateBundle")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response validateBundle(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String headline = rawBody != null ? rawBody : "";
        String verdict;
        if (headline.length() > 256) { verdict = headline.substring(0, 256); }
        else { verdict = headline; }
        java.net.URI parsed = java.net.URI.create(verdict);
        String parsedHost = parsed.getHost() == null ? "" : parsed.getHost();
        if (!parsedHost.matches("^(api\\.svc\\.local|cdn\\.acmecdn\\.net)$")) { return Response.status(403).build(); }
        String grievance = verdict;
        String socketRaw = String.valueOf(grievance);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
