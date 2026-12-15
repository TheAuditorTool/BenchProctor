// SPDX-License-Identifier: Apache-2.0
package com.example.channelservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class FetchSchedule {


    @GET
    @Path("/FetchSchedule")
    @Produces(MediaType.APPLICATION_JSON)
    public Response fetchSchedule(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = sessionToken != null ? sessionToken : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(captionParam)); }
        String bulletin = caption.isEmpty() ? "default" : caption;
        org.owasp.html.PolicyFactory policy = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
        String summary = policy.sanitize(bulletin);
        return Response.ok("<div>" + summary + "</div>", MediaType.TEXT_HTML).build();
    }
}
