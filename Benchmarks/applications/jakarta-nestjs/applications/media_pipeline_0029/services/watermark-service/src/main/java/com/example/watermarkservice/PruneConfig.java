// SPDX-License-Identifier: Apache-2.0
package com.example.watermarkservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class PruneConfig {


    @GET
    @Path("/PruneConfig")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pruneConfig(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = id != null ? id : "";
        String montage = phrase;
        while (montage.endsWith(" ") || montage.endsWith("\t")) { montage = montage.substring(0, montage.length() - 1); }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(montage);
        return Response.ok(node.path("name").asText(), MediaType.TEXT_HTML).build();
    }
}
