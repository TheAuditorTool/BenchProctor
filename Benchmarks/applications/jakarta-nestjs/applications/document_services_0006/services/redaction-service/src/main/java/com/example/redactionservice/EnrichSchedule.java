// SPDX-License-Identifier: Apache-2.0
package com.example.redactionservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class EnrichSchedule {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichSchedule(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = xCustomHeader != null ? xCustomHeader : "";
        String addendum;
        if (memo.length() > 65536) { addendum = memo.substring(0, 65536); }
        else { addendum = memo; }
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(addendum).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String dossier = resolved.toString();
        Files.write(Paths.get(dossier), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
