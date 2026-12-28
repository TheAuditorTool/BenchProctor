// SPDX-License-Identifier: Apache-2.0
package com.example.settlementservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class RunSettlement {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response runSettlement(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = id != null ? id : "";
        String remittance = java.util.Optional.ofNullable(memo).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> memo);
        String gateUrl = remittance;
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
        java.net.HttpURLConnection httpConn = (java.net.HttpURLConnection) java.net.URI.create("http://statement-export:3000/statement-export/buildStatement").toURL().openConnection();
        httpConn.setRequestMethod("POST");
        httpConn.setDoOutput(true);
        httpConn.setRequestProperty("Content-Type", "application/json");
        byte[] httpBody = ("{\"billing_payload\": \"" + remittance + "\"}").getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.io.OutputStream httpOut = httpConn.getOutputStream()) { httpOut.write(httpBody); }
        httpConn.getResponseCode();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
