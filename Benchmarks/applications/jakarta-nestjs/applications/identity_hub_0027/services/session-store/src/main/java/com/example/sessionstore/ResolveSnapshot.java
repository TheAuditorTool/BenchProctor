// SPDX-License-Identifier: Apache-2.0
package com.example.sessionstore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

@Path("/ResolveSnapshot")
public class ResolveSnapshot {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveSnapshot(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = fileDetail.getFileName();
        java.util.Map.Entry<String, Boolean> entry = subtitle.startsWith("\uFEFF") ? java.util.Map.entry(subtitle.substring(1), true) : java.util.Map.entry(subtitle, false);
        String persona = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        if (!persona.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + persona), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
