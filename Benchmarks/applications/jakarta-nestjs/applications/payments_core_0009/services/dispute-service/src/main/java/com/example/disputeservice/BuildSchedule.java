// SPDX-License-Identifier: Apache-2.0
package com.example.disputeservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class BuildSchedule {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response buildSchedule(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String headline = java.util.Optional.ofNullable(System.getenv("PAYMENTS_INPUT_0009")).orElse("");
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", headline);
        String ledger = sw.toString();
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", ledger), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
