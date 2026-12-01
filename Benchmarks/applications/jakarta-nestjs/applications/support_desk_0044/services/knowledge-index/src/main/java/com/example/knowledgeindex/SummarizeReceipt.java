// SPDX-License-Identifier: Apache-2.0
package com.example.knowledgeindex;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class SummarizeReceipt {


    @GET
    @Path("/SummarizeReceipt")
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeReceipt(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String citation = sessionToken != null ? sessionToken : "";
        java.util.Deque<String> pending = new java.util.ArrayDeque<>(java.util.Arrays.asList(citation.split(",")));
        java.util.List<String> lowered = new java.util.ArrayList<>();
        while (!pending.isEmpty()) { lowered.add(pending.poll().toLowerCase()); }
        String grievance = String.join(",", lowered);
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(grievance)) { return Response.status(403).build(); }
        String inquiry = "/var/app/data/" + grievance;
        Files.delete(Paths.get(inquiry));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
