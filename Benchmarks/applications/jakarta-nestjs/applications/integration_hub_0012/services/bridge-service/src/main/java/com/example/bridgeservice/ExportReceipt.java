// SPDX-License-Identifier: Apache-2.0
package com.example.bridgeservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class ExportReceipt {


    @POST
    @Path("/ExportReceipt/comments")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response exportReceipt(@jakarta.validation.constraints.Size(max = 4096) @FormParam("comment") String commentText, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = java.util.Optional.ofNullable(commentText).orElse("");
        String handshake;
        if (subtitle.length() > 256) { handshake = subtitle.substring(0, 256); }
        else { handshake = subtitle; }
        String streamedHtml = "<div class=\"comment\">" + handshake + "</div>";
        jakarta.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
