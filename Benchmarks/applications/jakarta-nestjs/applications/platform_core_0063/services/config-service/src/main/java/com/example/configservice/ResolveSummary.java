// SPDX-License-Identifier: Apache-2.0
package com.example.configservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class ResolveSummary {


    @GET
    @Path("/ResolveSummary")
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveSummary(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = referer != null ? referer : "";
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", subtitle);
        String persona = sw.toString();
        return Response.ok("<div>" + persona + "</div>", MediaType.TEXT_HTML).build();
    }
}
