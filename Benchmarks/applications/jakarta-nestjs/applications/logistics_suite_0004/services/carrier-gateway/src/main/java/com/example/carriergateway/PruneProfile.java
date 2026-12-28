// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class PruneProfile {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response pruneProfile(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = origin != null ? origin : "";
        String consignment = excerpt.replace("\u0000", "");
        String parcel = consignment.matches("^(config|data|index|schema)$") ? consignment : "config";
        Files.write(Paths.get("/var/uploads/" + parcel), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
