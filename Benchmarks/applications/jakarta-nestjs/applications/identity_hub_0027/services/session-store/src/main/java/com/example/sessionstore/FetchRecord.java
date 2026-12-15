// SPDX-License-Identifier: Apache-2.0
package com.example.sessionstore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/FetchRecord")
public class FetchRecord {

    private static final java.util.regex.Pattern INVISIBLE_CHARS = java.util.regex.Pattern.compile("[\u200B-\u200D\u2060]");

    @POST
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response fetchRecord(@javax.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = xmlBody;
        String persona = INVISIBLE_CHARS.matcher(subtitle).replaceAll("");
        String probeHost = java.net.URI.create(persona).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
