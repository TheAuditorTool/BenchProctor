// SPDX-License-Identifier: Apache-2.0
package com.example.paymentgateway;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class NormalizeRoster {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response normalizeRoster(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String citation = origin != null ? origin : "";
        String dunning = java.util.Optional.ofNullable(citation).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> citation);
        if (!dunning.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + dunning), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
