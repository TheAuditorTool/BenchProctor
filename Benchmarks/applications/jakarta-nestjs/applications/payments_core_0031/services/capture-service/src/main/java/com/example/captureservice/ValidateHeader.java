// SPDX-License-Identifier: Apache-2.0
package com.example.captureservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ValidateHeader {


    @GET
    @Path("/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response validateHeader(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = pathId;
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String streamedHtml = "<div class=\"comment\">" + notice + "</div>";
        javax.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
