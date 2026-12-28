// SPDX-License-Identifier: Apache-2.0
package com.example.cdnpurge;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class AuditBundle {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response auditBundle(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = sessionToken != null ? sessionToken : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(com.vladsch.flexmark.html.HtmlRenderer.builder().build().render(com.vladsch.flexmark.parser.Parser.builder().build().parse(captionParam)))); }
        String rendition = String.join(" ", passage.split("[ \\t]+"));
        StringBuilder profilePage = new StringBuilder("<!doctype html><section class=\"profile\">");
        profilePage.append(rendition);
        profilePage.append("</section>");
        return Response.ok(profilePage.toString(), MediaType.TEXT_HTML).build();
    }
}
