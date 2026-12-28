// SPDX-License-Identifier: Apache-2.0
package com.example.previewrenderer;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class RenderPreview {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response renderPreview(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = origin != null ? origin : "";
        String byline;
        switch (tagline.isEmpty() ? '\0' : tagline.charAt(0)) {
            case '\uFEFF': byline = tagline.substring(1); break;
            case ' ': case '\t': byline = tagline.strip(); break;
            default: byline = tagline; break;
        }
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://editorial-workflow:3000/editorial-workflow/reviewEditorial").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"publishing_payload\": \"" + byline + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
