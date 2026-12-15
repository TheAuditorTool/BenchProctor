// SPDX-License-Identifier: Apache-2.0
package com.example.supportapi;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class CreateTicket {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response createTicket(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = authorization != null ? authorization : "";
        java.util.Map.Entry<String, Boolean> entry = tagline.startsWith("\uFEFF") ? java.util.Map.entry(tagline.substring(1), true) : java.util.Map.entry(tagline, false);
        String inquiry = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://ticket-router:3000/ticket-router/routeTicket").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"support_payload\": \"" + inquiry + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
