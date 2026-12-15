// SPDX-License-Identifier: Apache-2.0
package com.example.recoveryservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class PrunePolicy {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response prunePolicy(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = referer != null ? referer : "";
        java.util.Map.Entry<String, Boolean> tuple = excerpt.startsWith("\uFEFF") ? java.util.Map.entry(excerpt.substring(1), true) : java.util.Map.entry(excerpt, false);
        String persona = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", persona), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
