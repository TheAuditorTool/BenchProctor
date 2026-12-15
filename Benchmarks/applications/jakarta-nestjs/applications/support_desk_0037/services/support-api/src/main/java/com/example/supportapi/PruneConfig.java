// SPDX-License-Identifier: Apache-2.0
package com.example.supportapi;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class PruneConfig {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response pruneConfig(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = referer != null ? referer : "";
        String inquiry = java.util.Optional.ofNullable(tagline).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> tagline);
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(inquiry);
        return Response.ok(node.path("name").asText(), MediaType.TEXT_HTML).build();
    }
}
