// SPDX-License-Identifier: Apache-2.0
package com.example.previewrenderer;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

public class EnrichProfile {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichProfile(@FormDataParam("upload") org.glassfish.jersey.media.multipart.FormDataContentDisposition uploadDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = java.util.Optional.ofNullable(uploadDetail.getFileName()).orElse("");
        String addendum = String.join(" ", phrase.split("[ \\t]+"));
        String byline = addendum.matches("^(config|data|index|schema)$") ? addendum : "config";
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + byline)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
