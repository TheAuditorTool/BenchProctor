// SPDX-License-Identifier: Apache-2.0
package com.example.fxservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

@Path("/EnrichMandate")
public class EnrichMandate {

    private static String normalize(String v) { return v.strip(); }

    @POST
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichMandate(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = fileDetail.getFileName();
        String disbursement = normalize(tagline);
        if (!disbursement.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        return Response.ok(new java.io.File("/var/app/data/" + disbursement), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
