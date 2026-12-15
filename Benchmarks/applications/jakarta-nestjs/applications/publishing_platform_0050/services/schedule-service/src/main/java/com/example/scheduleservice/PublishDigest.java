// SPDX-License-Identifier: Apache-2.0
package com.example.scheduleservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class PublishDigest {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishDigest(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String synopsis = host != null ? host : "";
        StringBuilder dataBuilder = new StringBuilder();
        dataBuilder.append(synopsis);
        String byline = dataBuilder.toString();
        Files.write(Paths.get("/var/uploads/" + byline), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
