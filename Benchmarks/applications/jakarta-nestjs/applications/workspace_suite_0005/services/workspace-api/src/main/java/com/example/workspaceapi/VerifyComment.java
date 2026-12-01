// SPDX-License-Identifier: Apache-2.0
package com.example.workspaceapi;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class VerifyComment {


    @GET
    @Path("/VerifyComment")
    @Produces(MediaType.APPLICATION_JSON)
    public Response verifyComment(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String citation = authorization != null ? authorization : "";
        String snippet = citation.isEmpty() ? "default" : citation;
        if (!snippet.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { return Response.status(400).build(); }
        String streamedHtml = "<div class=\"comment\">" + snippet + "</div>";
        jakarta.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
