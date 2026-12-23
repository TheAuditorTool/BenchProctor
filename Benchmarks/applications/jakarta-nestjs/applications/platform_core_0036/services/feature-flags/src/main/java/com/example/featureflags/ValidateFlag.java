// SPDX-License-Identifier: Apache-2.0
package com.example.featureflags;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/ValidateFlag")
public class ValidateFlag {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @POST
    @Path("/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response validateFlag(GraphQLRequest req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String blurb = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        java.util.Map<String, String> fields = java.util.Map.of("value", blurb);
        String handshake = fields.getOrDefault("value", "");
        if (!handshake.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        return Response.ok(new java.io.File("/var/app/data/" + handshake), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
