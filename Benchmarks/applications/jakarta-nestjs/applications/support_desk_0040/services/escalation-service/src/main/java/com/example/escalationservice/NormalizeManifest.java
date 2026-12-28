// SPDX-License-Identifier: Apache-2.0
package com.example.escalationservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class NormalizeManifest {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response normalizeManifest(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String wording = sessionToken != null ? sessionToken : "";
        String grievance = java.util.concurrent.CompletableFuture
            .supplyAsync(() -> wording.length() > 65536 ? wording.substring(0, 65536).strip() : wording.strip())
            .join();
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String inquiry = destinations.get(grievance);
        if (inquiry == null) { return Response.status(400).entity("unknown destination").build(); }
        String probeHost = java.net.URI.create(inquiry).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
