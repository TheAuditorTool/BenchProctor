// SPDX-License-Identifier: Apache-2.0
package com.example.captionservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class ResolveCheckpoint {


    @GET
    @Path("/ResolveCheckpoint")
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveCheckpoint(@javax.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subject = sessionToken != null ? sessionToken : "";
        String rendition;
        try { rendition = String.valueOf(Integer.parseInt(subject)); }
        catch (NumberFormatException e) { rendition = subject; }
        Files.write(Paths.get("/var/uploads/" + rendition), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
