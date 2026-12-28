// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class FormatRelease {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatRelease(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String synopsis = origin != null ? origin : "";
        String summary;
        switch (synopsis.isEmpty() ? '\0' : synopsis.charAt(0)) {
            case '\uFEFF': summary = synopsis.substring(1); break;
            case ' ': case '\t': summary = synopsis.strip(); break;
            default: summary = synopsis; break;
        }
        String caption = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(summary), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL probeUrl = java.net.URI.create(caption).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
