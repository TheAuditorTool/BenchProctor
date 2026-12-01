// SPDX-License-Identifier: Apache-2.0
package com.example.auditlog;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;

@Path("/")
public class FormatThreshold {


    @GET
    @Path("/FormatThreshold")
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatThreshold(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = host != null ? host : "";
        java.util.function.Supplier<String> valueSupplier = () -> excerpt.strip();
        String persona = valueSupplier.get();
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(persona.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        return Response.ok(deserialized, MediaType.TEXT_HTML).build();
    }
}
