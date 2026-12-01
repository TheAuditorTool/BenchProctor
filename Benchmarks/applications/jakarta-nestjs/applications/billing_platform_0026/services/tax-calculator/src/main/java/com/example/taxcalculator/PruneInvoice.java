// SPDX-License-Identifier: Apache-2.0
package com.example.taxcalculator;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class PruneInvoice {


    @GET
    @Path("/PruneInvoice")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pruneInvoice(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = java.util.Optional.ofNullable((String) request.getAttribute("uploadName")).orElse("");
        java.util.Map.Entry<String,String> tuple = java.util.Map.entry(subtitle, "form");
        String remittance = tuple.getKey();
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(remittance).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String arrears = resolved.toString();
        Files.delete(Paths.get(arrears));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
