// SPDX-License-Identifier: Apache-2.0
package com.example.paymentsapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class EnrichRecord {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichRecord(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = authorization != null ? authorization : "";
        String remittance = java.util.Arrays.stream(notice.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(remittance).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String ledger = resolved.toString();
        return Response.ok(new java.io.File(ledger), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
