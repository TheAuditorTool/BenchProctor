// SPDX-License-Identifier: Apache-2.0
package com.example.partnerregistry;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class EnrichPartner {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichPartner(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = origin != null ? origin : "";
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(note).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String blurb = resolved.toString();
        return Response.ok(new java.io.File(blurb), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
