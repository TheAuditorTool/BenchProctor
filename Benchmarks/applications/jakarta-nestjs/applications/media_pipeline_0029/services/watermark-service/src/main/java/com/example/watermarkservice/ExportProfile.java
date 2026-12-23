// SPDX-License-Identifier: Apache-2.0
package com.example.watermarkservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class ExportProfile {


    @GET
    @Path("/ExportProfile")
    @Produces(MediaType.APPLICATION_JSON)
    public Response exportProfile(@javax.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = userAgent != null ? userAgent : "";
        String montage = phrase.replace("\u0000", "");
        return Response.ok("<div>" + montage + "</div>", MediaType.TEXT_HTML).build();
    }
}
