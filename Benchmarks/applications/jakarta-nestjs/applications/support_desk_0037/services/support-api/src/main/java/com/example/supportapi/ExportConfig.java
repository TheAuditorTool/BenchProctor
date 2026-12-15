// SPDX-License-Identifier: Apache-2.0
package com.example.supportapi;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ExportConfig {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response exportConfig(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = xCustomHeader != null ? xCustomHeader : "";
        java.util.Map.Entry<String, Boolean> entry = tagline.startsWith("\uFEFF") ? java.util.Map.entry(tagline.substring(1), true) : java.util.Map.entry(tagline, false);
        String inquiry = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        return Response.ok(new java.io.File("/var/app/data/" + inquiry), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
