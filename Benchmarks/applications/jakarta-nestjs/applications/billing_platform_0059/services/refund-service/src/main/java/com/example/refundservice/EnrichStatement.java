// SPDX-License-Identifier: Apache-2.0
package com.example.refundservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class EnrichStatement {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichStatement(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String wording = sessionToken != null ? sessionToken : "";
        java.util.Map.Entry<String, Boolean> edge = wording.startsWith("\uFEFF") ? java.util.Map.entry(wording.substring(1), true) : java.util.Map.entry(wording, false);
        String remittance = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        if (!remittance.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { return Response.status(400).build(); }
        String streamedHtml = "<div class=\"comment\">" + remittance + "</div>";
        javax.ws.rs.core.StreamingOutput htmlStream = htmlOut -> htmlOut.write(streamedHtml.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        return Response.ok(htmlStream, MediaType.TEXT_HTML).build();
    }
}
