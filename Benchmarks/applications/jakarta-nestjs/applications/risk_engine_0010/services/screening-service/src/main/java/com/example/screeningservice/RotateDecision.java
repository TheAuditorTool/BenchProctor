// SPDX-License-Identifier: Apache-2.0
package com.example.screeningservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class RotateDecision {


    @GET
    @Path("/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rotateDecision(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = pathId;
        String verdict = java.net.URLDecoder.decode(passage, java.nio.charset.StandardCharsets.UTF_8);
        String grievance = verdict.matches("^(plain|markdown|html|text)$") ? verdict : "plain";
        String streamedHtml = "<div class=\"comment\">" + grievance + "</div>";
        javax.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
