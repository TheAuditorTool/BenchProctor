// SPDX-License-Identifier: Apache-2.0
package com.example.bridgeservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class FetchSummary {


    @GET
    @Path("/FetchSummary")
    @Produces(MediaType.APPLICATION_JSON)
    public Response fetchSummary(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = java.util.Optional.ofNullable(System.getenv("INTEGRATIONS_INPUT_0008")).orElse("");
        java.util.Properties box = new java.util.Properties();
        box.setProperty("value", preface);
        String handshake = box.getProperty("value", "");
        Files.write(Paths.get("/var/uploads/" + handshake), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
