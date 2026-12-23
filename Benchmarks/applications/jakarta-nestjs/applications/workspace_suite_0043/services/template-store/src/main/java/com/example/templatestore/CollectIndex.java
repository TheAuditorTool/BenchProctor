// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

public class CollectIndex {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectIndex(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = fileDetail.getFileName();
        String footnote = String.join(" ", note.split("[ \\t]+"));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(footnote).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String phrase = resolved.toString();
        return Response.ok(new java.io.File(phrase), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
