// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class RenderReservation {


    @GET
    @Path("/RenderReservation")
    @Produces(MediaType.APPLICATION_JSON)
    public Response renderReservation(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String citation = java.util.Optional.ofNullable((String) request.getAttribute("uploadName")).orElse("");
        String backorder;
        if (citation.length() > 256) { backorder = citation.substring(0, 256); }
        else { backorder = citation; }
        Files.delete(Paths.get("/var/app/data/" + backorder));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
