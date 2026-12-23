// SPDX-License-Identifier: Apache-2.0
package com.example.signatureservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class FormatRoster {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatRoster(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = sessionToken != null ? sessionToken : "";
        java.util.Map.Entry<String, Boolean> edge = phrase.startsWith("\uFEFF") ? java.util.Map.entry(phrase.substring(1), true) : java.util.Map.entry(phrase, false);
        String dossier = edge.getValue() ? edge.getKey().strip() : edge.getKey();
        return Response.ok("<div>" + dossier + "</div>", MediaType.TEXT_HTML).build();
    }
}
