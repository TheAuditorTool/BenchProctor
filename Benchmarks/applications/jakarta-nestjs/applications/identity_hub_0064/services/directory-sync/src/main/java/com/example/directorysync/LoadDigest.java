// SPDX-License-Identifier: Apache-2.0
package com.example.directorysync;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class LoadDigest {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadDigest(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = xForwardedFor != null ? xForwardedFor : "";
        return Response.ok("<div>" + passage + "</div>", MediaType.TEXT_HTML).build();
    }
}
