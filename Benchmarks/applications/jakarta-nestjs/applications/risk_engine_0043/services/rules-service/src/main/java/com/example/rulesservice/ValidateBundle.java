// SPDX-License-Identifier: Apache-2.0
package com.example.rulesservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class ValidateBundle {


    @POST
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response validateBundle(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = rawBody != null ? rawBody : "";
        String verdict = notice;
        while (verdict.endsWith(" ") || verdict.endsWith("\t")) { verdict = verdict.substring(0, verdict.length() - 1); }
        java.nio.file.Path baseName = java.nio.file.Paths.get(verdict).getFileName();
        String grievance = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.write(Paths.get(grievance), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
