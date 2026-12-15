// SPDX-License-Identifier: Apache-2.0
package com.example.tracecollector;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

@Path("/PublishSummary")
public class PublishSummary {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishSummary(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String headline = fileDetail.getFileName();
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", headline));
        String cohort = options.get("value");
        java.nio.file.Path baseName = java.nio.file.Paths.get(cohort).getFileName();
        String gauge = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        return Response.ok(new java.io.File(gauge), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
