// SPDX-License-Identifier: Apache-2.0
package com.example.syndicationfeed;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class PushSyndication {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response pushSyndication(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subject = id != null ? id : "";
        java.util.Map.Entry<String, Boolean> entry = subject.startsWith("\uFEFF") ? java.util.Map.entry(subject.substring(1), true) : java.util.Map.entry(subject, false);
        String byline = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://schedule-service:3000/schedule-service/schedulePublication").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"publishing_payload\": \"" + byline + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
