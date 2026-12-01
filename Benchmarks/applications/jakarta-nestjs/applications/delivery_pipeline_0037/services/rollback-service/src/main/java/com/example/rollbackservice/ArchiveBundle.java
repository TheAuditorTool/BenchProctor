// SPDX-License-Identifier: Apache-2.0
package com.example.rollbackservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.glassfish.jersey.media.multipart.FormDataParam;

@Path("/")
public class ArchiveBundle {


    @POST
    @Path("/ArchiveBundle")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveBundle(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String synopsis = fileDetail.getFileName();
        String prefix = synopsis.length() > 0 ? synopsis.substring(0, 1).toLowerCase() : "";
        String summary;
        switch (prefix) {
            case "h": summary = synopsis.toLowerCase(); break;
            case "f": summary = synopsis.toUpperCase(); break;
            default: summary = synopsis.strip(); break;
        }
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(summary)) { return Response.status(403).build(); }
        String headline = "/var/app/data/" + summary;
        String content = Files.readString(Paths.get(headline), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
