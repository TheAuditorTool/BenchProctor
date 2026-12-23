// SPDX-License-Identifier: Apache-2.0
package com.example.directorysync;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class AnnotateRoster {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response annotateRoster(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = authorization != null ? authorization : "";
        String persona = java.util.Optional.ofNullable(passage).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> passage);
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(persona).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String summary = resolved.toString();
        try (java.io.InputStream dataIn = new java.io.FileInputStream(summary)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
