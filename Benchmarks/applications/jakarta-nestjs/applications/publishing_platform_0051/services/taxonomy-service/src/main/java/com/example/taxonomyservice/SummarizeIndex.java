// SPDX-License-Identifier: Apache-2.0
package com.example.taxonomyservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class SummarizeIndex {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeIndex(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = id != null ? id : "";
        java.util.concurrent.CompletableFuture<String> fut = java.util.concurrent.CompletableFuture
            .supplyAsync(() -> note.replace("\t", " ").strip())
            .thenApply(v -> v.length() > 65536 ? v.substring(0, 65536).strip() : v.strip());
        String byline = fut.get(5, java.util.concurrent.TimeUnit.SECONDS);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String addendum = destinations.get(byline);
        if (addendum == null) { return Response.status(400).entity("unknown destination").build(); }
        String probeHost = java.net.URI.create(addendum).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
