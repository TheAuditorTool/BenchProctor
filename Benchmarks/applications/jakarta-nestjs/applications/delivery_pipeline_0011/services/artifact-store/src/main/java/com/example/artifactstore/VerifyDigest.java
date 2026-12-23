// SPDX-License-Identifier: Apache-2.0
package com.example.artifactstore;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class VerifyDigest {


    @GET
    @Path("/VerifyDigest")
    @Produces(MediaType.APPLICATION_JSON)
    public Response verifyDigest(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = userAgent != null ? userAgent : "";
        String phrase = java.util.stream.Stream.of(passage, "default").filter(candidate -> !candidate.isBlank()).findFirst().orElse("");
        java.nio.file.Path base = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path resolved = base.resolve(phrase).normalize();
        if (!resolved.startsWith(base)) { return Response.status(403).build(); }
        String caption = resolved.toString();
        String content = Files.readString(Paths.get(caption), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
