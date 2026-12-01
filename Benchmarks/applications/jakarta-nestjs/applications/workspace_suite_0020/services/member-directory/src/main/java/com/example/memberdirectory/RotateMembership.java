// SPDX-License-Identifier: Apache-2.0
package com.example.memberdirectory;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

@Path("/")
public class RotateMembership {


    @POST
    @Path("/RotateMembership/comments")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response rotateMembership(@javax.validation.constraints.Size(max = 4096) @FormParam("comment") String commentText, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = java.util.Optional.ofNullable(commentText).orElse("");
        String prefix = heading.length() > 0 ? heading.substring(0, 1).toLowerCase() : "";
        String excerpt;
        switch (prefix) {
            case "h": excerpt = heading.toLowerCase(); break;
            case "f": excerpt = heading.toUpperCase(); break;
            default: excerpt = heading.strip(); break;
        }
        java.net.URI parsed = java.net.URI.create(excerpt);
        String parsedHost = parsed.getHost() == null ? "" : parsed.getHost();
        if (!parsedHost.matches("^(api\\.svc\\.local|cdn\\.acmecdn\\.net)$")) { return Response.status(403).build(); }
        String snippet = excerpt;
        String socketRaw = String.valueOf(snippet);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
