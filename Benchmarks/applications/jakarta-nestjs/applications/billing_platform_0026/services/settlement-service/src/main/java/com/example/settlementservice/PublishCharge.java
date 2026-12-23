// SPDX-License-Identifier: Apache-2.0
package com.example.settlementservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class PublishCharge {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishCharge(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = java.util.Optional.ofNullable(System.getenv("BILLING_INPUT_0026")).orElse("");
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(subtitle);
        String remittance = dataBuilder.toString();
        if (!remittance.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        Files.delete(Paths.get("/var/app/data/" + remittance));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
