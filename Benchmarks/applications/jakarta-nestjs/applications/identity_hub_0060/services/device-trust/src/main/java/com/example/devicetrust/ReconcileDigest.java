// SPDX-License-Identifier: Apache-2.0
package com.example.devicetrust;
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
public class ReconcileDigest {


    @POST
    @Path("/ReconcileDigest")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileDigest(@jakarta.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = multipartField != null ? multipartField : "";
        String persona = java.net.URLDecoder.decode(paragraph, java.nio.charset.StandardCharsets.UTF_8);
        java.nio.file.Path baseName = java.nio.file.Paths.get(persona).getFileName();
        String blurb = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(blurb));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
