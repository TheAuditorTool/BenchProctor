// SPDX-License-Identifier: Apache-2.0
package com.example.canarycontroller;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class ArchiveBundle {

    private static String normalize(String v) { return v.strip(); }

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveBundle(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = referer != null ? referer : "";
        String heading = normalize(passage);
        java.nio.file.Path baseName = java.nio.file.Paths.get(heading).getFileName();
        String excerpt = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(excerpt), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
