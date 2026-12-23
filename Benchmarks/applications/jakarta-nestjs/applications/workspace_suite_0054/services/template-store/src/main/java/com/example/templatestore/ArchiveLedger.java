// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ArchiveLedger {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveLedger(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String blurb = id != null ? id : "";
        String wording = java.util.Arrays.stream(blurb.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        if (!wording.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get("/var/app/data/" + wording), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
