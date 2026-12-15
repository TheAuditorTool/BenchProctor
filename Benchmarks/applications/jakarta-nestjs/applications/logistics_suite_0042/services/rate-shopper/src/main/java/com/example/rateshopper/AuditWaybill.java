// SPDX-License-Identifier: Apache-2.0
package com.example.rateshopper;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class AuditWaybill {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response auditWaybill(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String blurb = id != null ? id : "";
        java.util.Map.Entry<String, Boolean> entry = blurb.startsWith("\uFEFF") ? java.util.Map.entry(blurb.substring(1), true) : java.util.Map.entry(blurb, false);
        String consignment = entry.getValue() ? entry.getKey().strip() : entry.getKey();
        String parcel = consignment.matches("^(config|data|index|schema)$") ? consignment : "config";
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + parcel), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
