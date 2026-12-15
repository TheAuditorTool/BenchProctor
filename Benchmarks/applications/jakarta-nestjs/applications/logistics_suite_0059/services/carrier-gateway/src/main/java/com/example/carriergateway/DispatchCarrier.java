// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class DispatchCarrier {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response dispatchCarrier(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = origin != null ? origin : "";
        String consignment;
        switch (phrase.isEmpty() ? '\0' : phrase.charAt(0)) {
            case '\uFEFF': consignment = phrase.substring(1); break;
            case ' ': case '\t': consignment = phrase.strip(); break;
            default: consignment = phrase; break;
        }
        String gateUrl = consignment;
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
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://shipping-api:3000/shipping-api/quoteShipment").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"shipping_payload\": \"" + consignment + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
