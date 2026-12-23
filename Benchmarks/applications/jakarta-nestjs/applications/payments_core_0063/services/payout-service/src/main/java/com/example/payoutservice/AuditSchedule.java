// SPDX-License-Identifier: Apache-2.0
package com.example.payoutservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class AuditSchedule {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response auditSchedule(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = origin != null ? origin : "";
        String ledger;
        try { ledger = String.valueOf(Integer.parseInt(transcript)); }
        catch (NumberFormatException e) { ledger = transcript; }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(ledger).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String remittance = resolved.toString();
        java.nio.file.Files.copy(java.nio.file.Paths.get(remittance), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
