// SPDX-License-Identifier: Apache-2.0
package com.example.cdnpurge;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class FetchCaption {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response fetchCaption(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = xForwardedFor != null ? xForwardedFor : "";
        String rendition = passage.replace("\u0000", "");
        String montage = rendition.matches("^(config|data|index|schema)$") ? rendition : "config";
        Files.write(Paths.get("/var/uploads/" + montage), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
