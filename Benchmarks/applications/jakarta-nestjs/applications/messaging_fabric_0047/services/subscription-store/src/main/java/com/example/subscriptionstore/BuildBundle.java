// SPDX-License-Identifier: Apache-2.0
package com.example.subscriptionstore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class BuildBundle {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response buildBundle(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = authorization != null ? authorization : "";
        String bulletin = tagline.isEmpty() ? "default" : tagline;
        if (!bulletin.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { return Response.status(400).build(); }
        return Response.ok("<div>" + bulletin + "</div>", MediaType.TEXT_HTML).build();
    }
}
