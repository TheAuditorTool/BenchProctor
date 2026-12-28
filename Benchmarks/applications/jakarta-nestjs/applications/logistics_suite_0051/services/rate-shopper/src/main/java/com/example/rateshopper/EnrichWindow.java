// SPDX-License-Identifier: Apache-2.0
package com.example.rateshopper;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class EnrichWindow {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichWindow(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = origin != null ? origin : "";
        java.util.Map.Entry<String, Boolean> tuple = caption.startsWith("\uFEFF") ? java.util.Map.entry(caption.substring(1), true) : java.util.Map.entry(caption, false);
        String consignment = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(consignment).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String parcel = resolved.toString();
        return Response.ok(new java.io.File(parcel), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
