// SPDX-License-Identifier: Apache-2.0
package com.example.watermarkservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class AnnotateSummary {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response annotateSummary(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subject = authorization != null ? authorization : "";
        java.util.regex.Matcher captured = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(subject);
        String montage = captured.matches() ? captured.group(1) : "";
        java.nio.file.Path baseName = java.nio.file.Paths.get(montage).getFileName();
        String rendition = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(rendition));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
