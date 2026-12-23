// SPDX-License-Identifier: Apache-2.0
package com.example.changelogbuilder;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class CompactManifest {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response compactManifest(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = origin != null ? origin : "";
        String tagline;
        try { tagline = String.valueOf(Integer.parseInt(paragraph)); }
        catch (NumberFormatException e) { tagline = paragraph; }
        java.net.URI parsed = java.net.URI.create(tagline);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        String probeHost = java.net.URI.create(tagline).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
