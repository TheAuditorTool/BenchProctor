// SPDX-License-Identifier: Apache-2.0
package com.example.labelservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/ExportCarrier")
public class ExportCarrier {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @POST
    @Path("/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response exportCarrier(GraphQLRequest req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String parcel = phrase;
        while (parcel.endsWith(" ") || parcel.endsWith("\t")) { parcel = parcel.substring(0, parcel.length() - 1); }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(parcel).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String consignment = resolved.toString();
        return Response.ok(new java.io.File(consignment), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
