// SPDX-License-Identifier: Apache-2.0
package com.example.disputeservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class RenderSummary {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }
    private static String normalize(String v) { return v.strip(); }

    @POST
    @Path("/RenderSummary/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response renderSummary(GraphQLRequest req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String ledger = normalize(note);
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(ledger).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String disbursement = resolved.toString();
        Files.delete(Paths.get(disbursement));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
