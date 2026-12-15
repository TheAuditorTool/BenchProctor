// SPDX-License-Identifier: Apache-2.0
package com.example.ticketrouter;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

public class AuditRoster {


    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response auditRoster(@jakarta.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = multipartField != null ? multipartField : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(tagline);
        String inquiry = dataBuilder.toString();
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(inquiry).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String grievance = resolved.toString();
        try (java.io.InputStream dataIn = new java.io.FileInputStream(grievance)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
