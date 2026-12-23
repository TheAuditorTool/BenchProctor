// SPDX-License-Identifier: Apache-2.0
package com.example.rollbackservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class ArchiveArtifact {


    @GET
    @Path("/ArchiveArtifact")
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveArtifact(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = java.util.Optional.ofNullable(System.getenv("DELIVERY_INPUT_0019")).orElse("");
        String subject;
        if (memo.length() > 65536) { subject = memo.substring(0, 65536); }
        else { subject = memo; }
        java.nio.file.Path baseName = java.nio.file.Paths.get(subject).getFileName();
        String summary = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(summary), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
