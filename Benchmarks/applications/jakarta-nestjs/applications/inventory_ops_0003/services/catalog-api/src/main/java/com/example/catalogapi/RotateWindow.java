// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
import org.glassfish.jersey.media.multipart.FormDataParam;

@Path("/")
public class RotateWindow {


    @POST
    @Path("/RotateWindow")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response rotateWindow(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = fileDetail.getFileName();
        String restock = java.util.Arrays.stream(notice.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        Files.delete(Paths.get("/var/app/data/" + restock));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
