// SPDX-License-Identifier: Apache-2.0
package com.example.tracecollector;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/ReconcileCheckpoint")
public class ReconcileCheckpoint {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileCheckpoint(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String headline = host != null ? host : "";
        String cohort;
        if (headline.length() > 65536) { cohort = headline.substring(0, 65536); }
        else { cohort = headline; }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode node = objectMapper.readTree(cohort);
        return Response.ok(node.path("name").asText(), MediaType.TEXT_HTML).build();
    }
}
