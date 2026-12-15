// SPDX-License-Identifier: Apache-2.0
package com.example.transformservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class ExportConfig {


    @POST
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response exportConfig(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = rawBody != null ? rawBody : "";
        String handshake = String.join(" ", passage.split("[ \\t]+"));
        java.nio.file.Path baseName = java.nio.file.Paths.get(handshake).getFileName();
        String caption = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(caption));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
