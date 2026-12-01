// SPDX-License-Identifier: Apache-2.0
package com.example.labelservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class FormatReport {


    @GET
    @Path("/FormatReport")
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatReport(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = java.util.Optional.ofNullable((String) request.getAttribute("uploadName")).orElse("");
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(passage).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String consignment = resolved.toString();
        Files.delete(Paths.get(consignment));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
