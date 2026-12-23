// SPDX-License-Identifier: Apache-2.0
package com.example.directorysync;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class SyncDirectory {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response syncDirectory(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = java.util.Optional.ofNullable(System.getenv("IDENTITY_INPUT_0012")).orElse("");
        String persona;
        if (passage.length() > 65536) { persona = passage.substring(0, 65536); }
        else { persona = passage; }
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://profile-api:3000/profile-api/updateProfile").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"identity_payload\": \"" + persona + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
