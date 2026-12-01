// SPDX-License-Identifier: Apache-2.0
package com.example.configservice;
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
public class RotateSchedule {


    @POST
    @Path("/RotateSchedule")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response rotateSchedule(@javax.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = multipartField != null ? multipartField : "";
        String persona;
        try { persona = String.valueOf(Integer.parseInt(subtitle)); }
        catch (NumberFormatException e) { persona = subtitle; }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(persona).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String handshake = resolved.toString();
        Files.delete(Paths.get(handshake));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
