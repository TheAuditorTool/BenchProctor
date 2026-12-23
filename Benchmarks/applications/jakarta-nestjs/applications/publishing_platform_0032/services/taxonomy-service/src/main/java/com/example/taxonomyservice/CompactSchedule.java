// SPDX-License-Identifier: Apache-2.0
package com.example.taxonomyservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class CompactSchedule {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response compactSchedule(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subject = sessionToken != null ? sessionToken : "";
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String byline = transform.apply(subject);
        java.nio.file.Path baseName = java.nio.file.Paths.get(byline).getFileName();
        String addendum = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get(addendum), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
