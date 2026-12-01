// SPDX-License-Identifier: Apache-2.0
package com.example.channelservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class ProvisionChannel {


    @GET
    @Path("/ProvisionChannel")
    @Produces(MediaType.APPLICATION_JSON)
    public Response provisionChannel(@javax.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String footnote = userAgent != null ? userAgent : "";
        String gateUrl = footnote;
        boolean gateAllowed = false;
        try {
            java.net.URI gateUri = new java.net.URI(gateUrl);
            gateAllowed = ("http".equalsIgnoreCase(gateUri.getScheme()) || "https".equalsIgnoreCase(gateUri.getScheme()))
                    && gateUri.getRawUserInfo() == null
                    && !java.util.regex.Pattern.compile("[\\x00-\\x20\\x7f\\\\]").matcher(gateUrl).find()
                    && gateUri.getHost() != null
                    && java.util.Set.of("api.svc.local", "cdn.acmecdn.net").contains(gateUri.getHost());
        } catch (java.net.URISyntaxException ignored) {
            gateAllowed = false;
        }
        if (!gateAllowed) {
            return Response.status(403).entity("forbidden host").build();
        }
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://template-service:3000/template-service/composeTemplate").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"messaging_payload\": \"" + footnote + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
