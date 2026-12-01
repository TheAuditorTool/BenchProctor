// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class LoadProfile {


    @GET
    @Path("/LoadProfile")
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadProfile(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = sessionToken != null ? sessionToken : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", transcript);
        String backorder = sw.toString();
        return Response.ok("<div>" + backorder + "</div>", MediaType.TEXT_HTML).build();
    }
}
