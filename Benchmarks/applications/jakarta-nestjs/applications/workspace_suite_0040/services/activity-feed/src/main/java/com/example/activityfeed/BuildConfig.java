// SPDX-License-Identifier: Apache-2.0
package com.example.activityfeed;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class BuildConfig {


    @GET
    @Path("/BuildConfig")
    @Produces(MediaType.APPLICATION_JSON)
    public Response buildConfig(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snippet = origin != null ? origin : "";
        String note = snippet;
        while (note.endsWith(" ") || note.endsWith("\t")) { note = note.substring(0, note.length() - 1); }
        java.nio.file.Path baseName = java.nio.file.Paths.get(note).getFileName();
        String citation = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(citation), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
