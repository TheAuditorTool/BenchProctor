// SPDX-License-Identifier: Apache-2.0
package com.example.checkoutgateway;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class CollectRoster {


    @GET
    @Path("/CollectRoster")
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectRoster(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snippet = origin != null ? origin : "";
        String voucher = java.util.Arrays.stream(snippet.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(voucher).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String backorder = resolved.toString();
        Files.delete(Paths.get(backorder));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
