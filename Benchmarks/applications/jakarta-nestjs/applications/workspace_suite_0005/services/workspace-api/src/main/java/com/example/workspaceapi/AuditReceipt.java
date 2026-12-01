// SPDX-License-Identifier: Apache-2.0
package com.example.workspaceapi;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class AuditReceipt {


    @GET
    @Path("/AuditReceipt")
    @Produces(MediaType.APPLICATION_JSON)
    public Response auditReceipt(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String citation = java.util.Optional.ofNullable(System.getenv("WORKSPACE_INPUT_0005")).orElse("");
        java.util.Properties holder = new java.util.Properties();
        holder.setProperty("value", citation);
        String snippet = holder.getProperty("value", "");
        Files.write(Paths.get("/var/uploads/" + snippet), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
