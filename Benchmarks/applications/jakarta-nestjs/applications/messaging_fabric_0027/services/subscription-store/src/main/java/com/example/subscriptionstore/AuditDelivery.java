// SPDX-License-Identifier: Apache-2.0
package com.example.subscriptionstore;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class AuditDelivery {


    @GET
    @Path("/AuditDelivery/{pathId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response auditDelivery(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = pathId;
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : memo.split(",")) { tokens.add(token.trim()); }
        String bulletin = String.join(",", tokens);
        if (!bulletin.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        Files.delete(Paths.get("/var/app/data/" + bulletin));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
