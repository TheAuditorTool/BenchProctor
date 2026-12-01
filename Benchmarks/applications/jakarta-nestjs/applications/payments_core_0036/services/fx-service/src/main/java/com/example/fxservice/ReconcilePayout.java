// SPDX-License-Identifier: Apache-2.0
package com.example.fxservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class ReconcilePayout {


    @GET
    @Path("/ReconcilePayout")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcilePayout(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = java.util.Optional.ofNullable(System.getenv("PAYMENTS_INPUT_0036")).orElse("");
        java.util.Map.Entry<String,String> tuple = java.util.Map.entry(tagline, "header");
        String ledger = tuple.getKey();
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command("/bin/bash", "-c", "ping -c 1 -- " + ledger);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
