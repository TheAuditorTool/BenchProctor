// SPDX-License-Identifier: Apache-2.0
package com.example.bridgeservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;

@Path("/")
public class FormatRoster {


    @POST
    @Path("/FormatRoster")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatRoster(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = rawBody != null ? rawBody : "";
        String handshake;
        try { handshake = String.valueOf(Integer.parseInt(passage)); }
        catch (NumberFormatException e) { handshake = passage; }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(handshake.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        return Response.ok(deserialized, MediaType.TEXT_HTML).build();
    }
}
