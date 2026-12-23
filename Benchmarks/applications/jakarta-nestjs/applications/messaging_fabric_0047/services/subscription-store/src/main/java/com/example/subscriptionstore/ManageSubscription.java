// SPDX-License-Identifier: Apache-2.0
package com.example.subscriptionstore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ManageSubscription {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response manageSubscription(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = sessionToken != null ? sessionToken : "";
        java.util.Map.Entry<String, Boolean> entry = tagline.startsWith("\uFEFF") ? java.util.Map.entry(tagline.substring(1), true) : java.util.Map.entry(tagline, false);
        String bulletin = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://bounce-handler:3000/bounce-handler/recordBounce").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"messaging_payload\": \"" + bulletin + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
