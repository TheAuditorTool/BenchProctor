// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

public class EnrichLedger {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichLedger(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = fileDetail.getFileName();
        String footnote;
        if (note.length() > 65536) { footnote = note.substring(0, 65536); }
        else { footnote = note; }
        java.nio.file.Path stagedUpload = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(stagedUpload, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(stagedUpload, java.nio.file.Paths.get("/var/app/data/" + footnote), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
