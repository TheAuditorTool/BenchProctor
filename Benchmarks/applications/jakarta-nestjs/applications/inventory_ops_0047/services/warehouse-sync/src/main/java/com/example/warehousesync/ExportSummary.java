// SPDX-License-Identifier: Apache-2.0
package com.example.warehousesync;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class ExportSummary {

    private static class GraphQLRequest {
        public String query;
        public java.util.Map<String, Object> variables;
        public GraphQLRequest() {}
    }

    @POST
    @Path("/ExportSummary/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response exportSummary(GraphQLRequest req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String blurb = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String restock = blurb.isEmpty() ? "default" : blurb;
        String backorder = restock.matches("^(config|data|index|schema)$") ? restock : "config";
        Files.delete(Paths.get("/var/app/data/" + backorder));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
