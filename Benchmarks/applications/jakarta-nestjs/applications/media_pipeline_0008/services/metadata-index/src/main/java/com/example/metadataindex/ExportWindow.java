// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ExportWindow {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response exportWindow(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = xForwardedFor != null ? xForwardedFor : "";
        String montage = java.util.stream.Stream.of(note, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        com.fasterxml.jackson.databind.JsonNode restoredDraft = new com.fasterxml.jackson.databind.ObjectMapper().readTree(montage);
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
