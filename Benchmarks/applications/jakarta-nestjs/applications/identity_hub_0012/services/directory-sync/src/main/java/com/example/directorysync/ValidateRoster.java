// SPDX-License-Identifier: Apache-2.0
package com.example.directorysync;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ValidateRoster {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response validateRoster(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = sessionToken != null ? sessionToken : "";
        String persona;
        if (passage.length() > 65536) { persona = passage.substring(0, 65536); }
        else { persona = passage; }
        String streamedHtml = "<div class=\"comment\">" + persona + "</div>";
        javax.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
