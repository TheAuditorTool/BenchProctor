// SPDX-License-Identifier: Apache-2.0
package com.example.transcodeservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class EnqueueTranscode {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response enqueueTranscode(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = origin != null ? origin : "";
        String rendition;
        switch (remark.isEmpty() ? '\0' : remark.charAt(0)) {
            case '\uFEFF': rendition = remark.substring(1); break;
            case ' ': case '\t': rendition = remark.strip(); break;
            default: rendition = remark; break;
        }
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://thumbnail-service:3000/thumbnail-service/renderThumbnail").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"media_payload\": \"" + rendition + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
