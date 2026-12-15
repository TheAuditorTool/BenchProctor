// SPDX-License-Identifier: Apache-2.0
package com.example.tracecollector;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/MergeManifest")
public class MergeManifest {

    private static String normalize(String v) { return v.strip(); }

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergeManifest(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String headline = java.util.Optional.ofNullable(System.getenv("TELEMETRY_INPUT_0002")).orElse("");
        String cohort = normalize(headline);
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + cohort), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
