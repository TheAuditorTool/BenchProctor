// SPDX-License-Identifier: Apache-2.0
package com.example.retryservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/CollectWindow")
public class CollectWindow {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectWindow(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String blurb = id != null ? id : "";
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", blurb));
        String handshake = options.get("value");
        com.fasterxml.jackson.databind.JsonNode restoredDraft = new com.fasterxml.jackson.databind.ObjectMapper().readTree(handshake);
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
