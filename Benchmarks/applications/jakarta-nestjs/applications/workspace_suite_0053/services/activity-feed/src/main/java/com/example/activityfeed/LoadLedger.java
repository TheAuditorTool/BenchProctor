// SPDX-License-Identifier: Apache-2.0
package com.example.activityfeed;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class LoadLedger {


    @GET
    @Path("/LoadLedger")
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadLedger(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = java.util.Optional.ofNullable(System.getenv("WORKSPACE_INPUT_0053")).orElse("");
        java.util.Deque<String> pending = new java.util.ArrayDeque<>(java.util.Arrays.asList(tagline.split(",")));
        java.util.List<String> lowered = new java.util.ArrayList<>();
        while (!pending.isEmpty()) { lowered.add(pending.poll().toLowerCase()); }
        String memo = String.join(",", lowered);
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(memo).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String note = resolved.toString();
        Files.delete(Paths.get(note));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
