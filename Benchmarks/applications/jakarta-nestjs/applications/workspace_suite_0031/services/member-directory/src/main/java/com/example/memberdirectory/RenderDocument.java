// SPDX-License-Identifier: Apache-2.0
package com.example.memberdirectory;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/RenderDocument")
public class RenderDocument {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response renderDocument(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = java.util.Optional.ofNullable(System.getenv("WORKSPACE_INPUT_0031")).orElse("");
        java.util.Map.Entry<String, Boolean> tuple = caption.startsWith("\uFEFF") ? java.util.Map.entry(caption.substring(1), true) : java.util.Map.entry(caption, false);
        String synopsis = tuple.getValue() ? tuple.getKey().strip() : tuple.getKey();
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("sh", "-c", "getent passwd -- " + synopsis), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
