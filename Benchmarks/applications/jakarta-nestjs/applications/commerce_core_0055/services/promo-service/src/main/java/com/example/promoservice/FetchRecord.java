// SPDX-License-Identifier: Apache-2.0
package com.example.promoservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class FetchRecord {


    @GET
    @Path("/FetchRecord")
    @Produces(MediaType.APPLICATION_JSON)
    public Response fetchRecord(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = java.util.Optional.ofNullable(System.getenv("ORDERS_INPUT_0055")).orElse("");
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + transcript}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
