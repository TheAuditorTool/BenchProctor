// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.glassfish.jersey.media.multipart.FormDataParam;

@Path("/")
public class RenderSchedule {


    @POST
    @Path("/RenderSchedule")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response renderSchedule(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = fileDetail.getFileName();
        java.util.Map<String, String> fields = java.util.Map.of("value", heading);
        String ledger = fields.getOrDefault("value", "");
        try (java.io.ObjectInputStream draftIn = new java.io.ObjectInputStream(new java.io.ByteArrayInputStream(java.util.Base64.getDecoder().decode(ledger)))) {
            draftIn.setObjectInputFilter(java.io.ObjectInputFilter.Config.createFilter("java.lang.String;java.util.HashMap;!*"));
            Object restoredDraft = draftIn.readObject();
            response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
