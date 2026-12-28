// SPDX-License-Identifier: Apache-2.0
package com.example.documentcollab;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ExportRoster {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response exportRoster(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = sessionToken != null ? sessionToken : "";
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(passage);
        String heading = captured.matches() ? captured.group(1) : "";
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + heading)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
