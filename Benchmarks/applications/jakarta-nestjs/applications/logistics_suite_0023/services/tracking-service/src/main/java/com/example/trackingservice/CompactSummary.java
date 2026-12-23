// SPDX-License-Identifier: Apache-2.0
package com.example.trackingservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class CompactSummary {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response compactSummary(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = sessionToken != null ? sessionToken : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.encoder.Encode.forHtml(captionParam)); }
        String parcel = caption.isEmpty() ? "default" : caption;
        String consignment = org.owasp.encoder.Encode.forHtml(parcel);
        return Response.ok("<div>" + consignment + "</div>", MediaType.TEXT_HTML).build();
    }
}
