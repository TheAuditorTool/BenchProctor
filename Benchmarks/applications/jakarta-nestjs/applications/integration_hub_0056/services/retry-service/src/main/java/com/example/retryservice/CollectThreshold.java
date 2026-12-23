// SPDX-License-Identifier: Apache-2.0
package com.example.retryservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/CollectThreshold")
public class CollectThreshold {

    private static String normalize(String v) { return v.strip(); }

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectThreshold(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String blurb = java.util.Optional.ofNullable(System.getenv("INTEGRATIONS_INPUT_0056")).orElse("");
        String handshake = normalize(blurb);
        String summary = handshake.matches("^(config|data|index|schema)$") ? handshake : "config";
        String content = Files.readString(Paths.get("/var/app/data/" + summary), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
