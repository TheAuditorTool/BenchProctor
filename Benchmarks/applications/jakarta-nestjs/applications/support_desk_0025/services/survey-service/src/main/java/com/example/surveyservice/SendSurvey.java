// SPDX-License-Identifier: Apache-2.0
package com.example.surveyservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class SendSurvey {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response sendSurvey(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = java.util.Optional.ofNullable(new String(java.nio.file.Files.readAllBytes(java.nio.file.Paths.get("/var/app/data.txt")))).orElse("");
        java.util.Map.Entry<String, Boolean> pair = heading.startsWith("\uFEFF") ? java.util.Map.entry(heading.substring(1), true) : java.util.Map.entry(heading, false);
        String grievance = pair.getValue() ? pair.getKey().strip() : pair.getKey();
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://support-api:3000/support-api/createTicket").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"support_payload\": \"" + grievance + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
