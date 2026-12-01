// SPDX-License-Identifier: Apache-2.0
package com.example.alerttriage;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class ArchiveSnapshot {


    @GET
    @Path("/ArchiveSnapshot")
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveSnapshot(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String headline = id != null ? id : "";
        String verdict = String.join(" ", headline.split("[ \\t]+"));
        java.util.Set<String> allowed = java.util.Set.of("ls", "cat", "date", "echo");
        if (!allowed.contains(verdict)) { return Response.status(403).build(); }
        String grievance = verdict;
        Runtime.getRuntime().exec(new String[]{grievance}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
