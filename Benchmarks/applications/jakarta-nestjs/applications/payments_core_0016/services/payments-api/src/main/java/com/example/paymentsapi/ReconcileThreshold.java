// SPDX-License-Identifier: Apache-2.0
package com.example.paymentsapi;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ReconcileThreshold {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileThreshold(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = authorization != null ? authorization : "";
        byte[] hexBytes = new byte[passage.length() / 2];
        for (int hexIdx = 0; hexIdx < hexBytes.length; hexIdx++) {
            hexBytes[hexIdx] = (byte) Integer.parseInt(passage.substring(hexIdx * 2, hexIdx * 2 + 2), 16);
        }
        String remittance = new String(hexBytes, java.nio.charset.StandardCharsets.UTF_8);
        String disbursement = remittance.matches("^(status|info|list|show)$") ? remittance : "status";
        Process lookupShell = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream lookupIn = new java.io.PrintStream(lookupShell.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            lookupIn.println("getent passwd -- " + disbursement);
        }
        lookupShell.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
