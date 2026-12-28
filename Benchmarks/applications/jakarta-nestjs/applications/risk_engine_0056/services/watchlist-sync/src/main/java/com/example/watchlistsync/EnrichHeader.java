// SPDX-License-Identifier: Apache-2.0
package com.example.watchlistsync;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

public class EnrichHeader {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichHeader(@FormDataParam("upload") org.glassfish.jersey.media.multipart.FormDataContentDisposition uploadDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = java.util.Optional.ofNullable(uploadDetail.getFileName()).orElse("");
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(tagline).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String verdict = resolved.toString();
        try (java.io.InputStream dataIn = new java.io.FileInputStream(verdict)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
