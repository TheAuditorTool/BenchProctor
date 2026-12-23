// SPDX-License-Identifier: Apache-2.0
package com.example.changelogbuilder;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;

public class LoadCheckpoint {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadCheckpoint(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = authorization != null ? authorization : "";
        String tagline;
        switch (paragraph.isEmpty() ? '\0' : paragraph.charAt(0)) {
            case '\uFEFF': tagline = paragraph.substring(1); break;
            case ' ': case '\t': tagline = paragraph.strip(); break;
            default: tagline = paragraph; break;
        }
        java.net.URI parsed = java.net.URI.create(tagline);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        String socketRaw = String.valueOf(tagline);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
