// SPDX-License-Identifier: Apache-2.0
package com.example.retryservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class ValidatePartner {


    @GET
    @Path("/ValidatePartner")
    @Produces(MediaType.APPLICATION_JSON)
    public Response validatePartner(@javax.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = userAgent != null ? userAgent : "";
        String handshake = String.join(" ", subtitle.split("[ \\t]+"));
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(handshake).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String notice = resolved.toString();
        Files.delete(Paths.get(notice));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
