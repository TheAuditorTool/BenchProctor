// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class FetchProfile {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response fetchProfile(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snippet = sessionToken != null ? sessionToken : "";
        String inquiry;
        if (snippet.length() > 65536) { inquiry = snippet.substring(0, 65536); }
        else { inquiry = snippet; }
        return Response.ok("<div>" + inquiry + "</div>", MediaType.TEXT_HTML).build();
    }
}
