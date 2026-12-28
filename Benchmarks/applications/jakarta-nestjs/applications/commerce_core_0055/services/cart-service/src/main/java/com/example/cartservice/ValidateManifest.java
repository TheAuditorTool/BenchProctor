// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ValidateManifest {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response validateManifest(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = sessionToken != null ? sessionToken : "";
        String captionParam = request.getParameter("caption");
        if (captionParam != null) { request.setAttribute("captionPreview", org.owasp.html.Sanitizers.FORMATTING.sanitize(captionParam)); }
        java.util.Map.Entry<String, Boolean> pair = transcript.startsWith("\uFEFF") ? java.util.Map.entry(transcript.substring(1), true) : java.util.Map.entry(transcript, false);
        String backorder = pair.getValue() ? pair.getKey().strip() : pair.getKey();
        String streamedHtml = "<div class=\"comment\">" + backorder + "</div>";
        javax.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
