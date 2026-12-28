// SPDX-License-Identifier: Apache-2.0
package com.example.tokenservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/ResolveSummary")
public class ResolveSummary {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveSummary(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = xCustomHeader != null ? xCustomHeader : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String persona = subtitle.isEmpty() ? "default" : subtitle;
        return Response.ok("<div>" + persona + "</div>", MediaType.TEXT_HTML).build();
    }
}
