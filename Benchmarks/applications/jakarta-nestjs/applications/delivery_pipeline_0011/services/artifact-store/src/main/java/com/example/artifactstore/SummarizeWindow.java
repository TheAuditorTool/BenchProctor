// SPDX-License-Identifier: Apache-2.0
package com.example.artifactstore;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class SummarizeWindow {


    @GET
    @Path("/SummarizeWindow")
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeWindow(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = java.util.Optional.ofNullable(System.getenv("DELIVERY_INPUT_0011")).orElse("");
        String phrase;
        if (passage.length() > 65536) { phrase = passage.substring(0, 65536); }
        else { phrase = passage; }
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + phrase), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
