// SPDX-License-Identifier: Apache-2.0
package com.example.attachmentstore;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class ValidateCheckpoint {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response validateCheckpoint(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snippet = host != null ? host : "";
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", snippet));
        String inquiry = options.get("value");
        if (!inquiry.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        Files.delete(Paths.get("/var/app/data/" + inquiry));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
