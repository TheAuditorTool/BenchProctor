// SPDX-License-Identifier: Apache-2.0
package com.example.digestservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.glassfish.jersey.media.multipart.FormDataParam;

@Path("/LoadLedger")
public class LoadLedger {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadLedger(@FormDataParam("upload") org.glassfish.jersey.media.multipart.FormDataContentDisposition uploadDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String summary = java.util.Optional.ofNullable(uploadDetail.getFileName()).orElse("");
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", summary));
        String bulletin = options.get("value");
        java.nio.file.Path baseName = java.nio.file.Paths.get(bulletin).getFileName();
        String notice = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(notice), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
