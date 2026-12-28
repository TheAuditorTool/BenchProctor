// SPDX-License-Identifier: Apache-2.0
package com.example.devicetrust;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class EnrollDevice {


    @GET
    @Path("/EnrollDevice/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrollDevice(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = pathId;
        java.util.Map.Entry<String, Boolean> pair = paragraph.startsWith("\uFEFF") ? java.util.Map.entry(paragraph.substring(1), true) : java.util.Map.entry(paragraph, false);
        String persona = pair.getValue() ? pair.getKey().strip() : pair.getKey();
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://directory-sync:3000/directory-sync/syncDirectory").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"identity_payload\": \"" + persona + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
