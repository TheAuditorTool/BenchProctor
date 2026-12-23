// SPDX-License-Identifier: Apache-2.0
package com.example.transformservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ResolveCheckpoint {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveCheckpoint(@javax.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = userAgent != null ? userAgent : "";
        String handshake = note.replace("\u0000", "");
        if (!handshake.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { return Response.status(400).build(); }
        String streamedHtml = "<div class=\"comment\">" + handshake + "</div>";
        javax.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
