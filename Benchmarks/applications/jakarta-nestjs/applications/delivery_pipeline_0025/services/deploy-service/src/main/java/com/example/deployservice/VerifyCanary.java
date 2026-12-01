// SPDX-License-Identifier: Apache-2.0
package com.example.deployservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class VerifyCanary {


    @GET
    @Path("/VerifyCanary")
    @Produces(MediaType.APPLICATION_JSON)
    public Response verifyCanary(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = referer != null ? referer : "";
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String footnote = transform.apply(note);
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(footnote)) { return Response.status(403).build(); }
        String preface = "/var/app/data/" + footnote;
        Files.delete(Paths.get(preface));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
