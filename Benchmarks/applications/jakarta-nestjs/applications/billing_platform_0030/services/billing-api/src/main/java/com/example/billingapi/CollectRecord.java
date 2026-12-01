// SPDX-License-Identifier: Apache-2.0
package com.example.billingapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class CollectRecord {


    @GET
    @Path("/CollectRecord")
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectRecord(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snippet = java.util.Optional.ofNullable(System.getenv("BILLING_INPUT_0030")).orElse("");
        String arrears;
        try { arrears = String.valueOf(Integer.parseInt(snippet)); }
        catch (NumberFormatException e) { arrears = snippet; }
        Files.delete(Paths.get("/var/app/data/" + arrears));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
