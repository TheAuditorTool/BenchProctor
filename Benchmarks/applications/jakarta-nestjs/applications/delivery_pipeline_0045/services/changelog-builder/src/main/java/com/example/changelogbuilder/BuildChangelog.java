// SPDX-License-Identifier: Apache-2.0
package com.example.changelogbuilder;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class BuildChangelog {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response buildChangelog(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = origin != null ? origin : "";
        String tagline;
        switch (paragraph.isEmpty() ? '\0' : paragraph.charAt(0)) {
            case '\uFEFF': tagline = paragraph.substring(1); break;
            case ' ': case '\t': tagline = paragraph.strip(); break;
            default: tagline = paragraph; break;
        }
        String gateUrl = tagline;
        boolean gateAllowed = false;
        try {
            java.net.URI gateUri = new java.net.URI(gateUrl);
            int gatePort = gateUri.getPort() != -1 ? gateUri.getPort() : "https".equalsIgnoreCase(gateUri.getScheme()) ? 443 : 80;
            gateAllowed = gateUri.getRawUserInfo() == null
                    && !java.util.regex.Pattern.compile("[\\x00-\\x20\\x7f\\\\]").matcher(gateUrl).find()
                    && ((gateUri.getScheme() + "://" + gateUri.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + gatePort).matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$");
        } catch (java.net.URISyntaxException ignored) {
            gateAllowed = false;
        }
        if (!gateAllowed) {
            return Response.status(403).entity("forbidden host").build();
        }
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://artifact-store:3000/artifact-store/publishArtifact").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"delivery_payload\": \"" + tagline + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
