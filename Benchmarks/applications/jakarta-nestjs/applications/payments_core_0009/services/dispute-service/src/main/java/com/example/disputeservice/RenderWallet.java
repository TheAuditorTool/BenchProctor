// SPDX-License-Identifier: Apache-2.0
package com.example.disputeservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class RenderWallet {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response renderWallet(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String headline = xCustomHeader != null ? xCustomHeader : "";
        java.util.Map<String, String> fields = java.util.Map.of("value", headline);
        String ledger = fields.getOrDefault("value", "");
        String remittance = ledger.matches("^(config|data|index|schema)$") ? ledger : "config";
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + remittance), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
