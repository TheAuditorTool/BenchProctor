// SPDX-License-Identifier: Apache-2.0
package com.example.featureflags;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/AnnotateBatch")
public class AnnotateBatch {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response annotateBatch(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = java.util.Optional.ofNullable(System.getenv("PLATFORM_INPUT_0034")).orElse("");
        String handshake = subtitle.replace("\u0000", "");
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("sh", "-c", "getent passwd -- " + handshake), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
