// SPDX-License-Identifier: Apache-2.0
package com.example.dashboardapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class MergeReceipt {


    @GET
    @Path("/MergeReceipt")
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergeReceipt(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = sessionToken != null ? sessionToken : "";
        java.util.function.Supplier<String> valueSupplier = () -> memo.strip();
        String cohort = valueSupplier.get();
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(cohort).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String gauge = resolved.toString();
        Files.write(Paths.get(gauge), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
