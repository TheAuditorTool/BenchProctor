// SPDX-License-Identifier: Apache-2.0
package com.example.rateshopper;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class CompactDigest {


    @GET
    @Path("/CompactDigest")
    @Produces(MediaType.APPLICATION_JSON)
    public Response compactDigest(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = xCustomHeader != null ? xCustomHeader : "";
        String parcel = heading.replace("\u0000", "");
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(parcel)) { return Response.status(403).build(); }
        String consignment = "/var/app/data/" + parcel;
        Files.write(Paths.get(consignment), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
