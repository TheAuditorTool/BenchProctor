// SPDX-License-Identifier: Apache-2.0
package com.example.shippingapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class FormatShipment {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatShipment(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = id != null ? id : "";
        String parcel = transcript.replace("\u0000", "");
        java.nio.file.Path baseName = java.nio.file.Paths.get(parcel).getFileName();
        String consignment = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        try (java.io.InputStream dataIn = new java.io.FileInputStream(consignment)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
