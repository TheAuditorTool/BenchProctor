// SPDX-License-Identifier: Apache-2.0
package com.example.watermarkservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

public class SummarizeManifest {

    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
    }

    @POST
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeManifest(@Valid UserInput req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subject = req.payload;
        String montage;
        if (subject.length() > 65536) { montage = subject.substring(0, 65536); }
        else { montage = subject; }
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("sh", "-c", "getent passwd -- " + montage), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
