// SPDX-License-Identifier: Apache-2.0
package com.example.quotaservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ArchiveManifest {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveManifest(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = referer != null ? referer : "";
        String persona;
        switch (passage.isEmpty() ? '\0' : passage.charAt(0)) {
            case '\uFEFF': persona = passage.substring(1); break;
            case ' ': case '\t': persona = passage.strip(); break;
            default: persona = passage; break;
        }
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + persona)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
