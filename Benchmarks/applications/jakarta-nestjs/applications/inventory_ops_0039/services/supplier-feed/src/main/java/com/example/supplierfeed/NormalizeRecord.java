// SPDX-License-Identifier: Apache-2.0
package com.example.supplierfeed;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class NormalizeRecord {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @POST
    @Path("/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response normalizeRecord(GraphQLRequest req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snippet = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        Object cachedValue = request.getAttribute("wrapper");
        String backorder = cachedValue != null ? cachedValue.toString() : snippet.strip();
        request.setAttribute("wrapper", backorder);
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String restock = destinations.get(backorder);
        if (restock == null) { return Response.status(400).entity("unknown destination").build(); }
        String probeHost = java.net.URI.create(restock).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
