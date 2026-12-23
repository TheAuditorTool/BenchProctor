// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ArchiveCaption {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveCaption(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String citation = sessionToken != null ? sessionToken : "";
        String rendition = java.util.stream.Stream.of(citation, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(rendition).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String montage = resolved.toString();
        return Response.ok(new java.io.File(montage), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
