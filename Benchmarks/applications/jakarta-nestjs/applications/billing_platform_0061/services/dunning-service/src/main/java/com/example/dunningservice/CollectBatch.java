// SPDX-License-Identifier: Apache-2.0
package com.example.dunningservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class CollectBatch {


    @POST
    @Path("/CollectBatch")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectBatch(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String footnote = rawBody != null ? rawBody : "";
        java.util.concurrent.CompletableFuture<String> fut = java.util.concurrent.CompletableFuture
            .supplyAsync(() -> footnote.strip().replace("\u0000", ""))
            .thenApply(v -> java.text.Normalizer.normalize(v, java.text.Normalizer.Form.NFC).strip());
        String remittance = fut.get(5, java.util.concurrent.TimeUnit.SECONDS);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String arrears = destinations.get(remittance);
        if (arrears == null) { return Response.status(400).entity("unknown destination").build(); }
        String probeHost = java.net.URI.create(arrears).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
