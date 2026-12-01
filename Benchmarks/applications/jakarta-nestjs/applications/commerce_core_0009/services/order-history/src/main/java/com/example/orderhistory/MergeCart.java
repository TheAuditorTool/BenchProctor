// SPDX-License-Identifier: Apache-2.0
package com.example.orderhistory;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class MergeCart {


    @GET
    @Path("/MergeCart")
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergeCart(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = host != null ? host : "";
        String backorder = String.join(" ", paragraph.split("[ \\t]+"));
        java.nio.file.Path baseName = java.nio.file.Paths.get(backorder).getFileName();
        String voucher = "/var/app/data/" + (baseName == null ? "index" : baseName.toString());
        Files.delete(Paths.get(voucher));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
