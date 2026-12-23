// SPDX-License-Identifier: Apache-2.0
package com.example.alerttriage;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class RotateDigest {


    @POST
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rotateDigest(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = rawBody != null ? rawBody : "";
        com.fasterxml.jackson.databind.JsonNode root = new com.fasterxml.jackson.databind.ObjectMapper().readTree(memo);
        String verdict = root.path("value").asText();
        java.nio.file.Path baseName = java.nio.file.Paths.get(verdict).getFileName();
        String grievance = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(grievance));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
