// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class BuildWindow {


    @GET
    @Path("/BuildWindow")
    @Produces(MediaType.APPLICATION_JSON)
    public Response buildWindow(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String quotation = java.util.Optional.ofNullable((String) request.getAttribute("uploadName")).orElse("");
        String montage = quotation.isEmpty() ? "default" : quotation;
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(montage).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String rendition = resolved.toString();
        String content = Files.readString(Paths.get(rendition), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
