// SPDX-License-Identifier: Apache-2.0
package com.example.mappingstore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ResolveSchedule {


    @GET
    @Path("/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveSchedule(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = pathId;
        java.util.Map.Entry<String, Boolean> pair = note.startsWith("\uFEFF") ? java.util.Map.entry(note.substring(1), true) : java.util.Map.entry(note, false);
        String handshake = pair.getValue() ? pair.getKey().strip() : pair.getKey();
        String excerpt = handshake.matches("^(status|info|list|show)$") ? handshake : "status";
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("sh", "-c", "getent passwd -- " + excerpt), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
