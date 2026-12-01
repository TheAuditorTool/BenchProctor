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
public class MergeReport {


    @GET
    @Path("/MergeReport")
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergeReport(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = java.util.Optional.ofNullable(System.getenv("PAYMENTS_INPUT_0040")).orElse("");
        Files.delete(Paths.get("/var/app/data/" + note));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
