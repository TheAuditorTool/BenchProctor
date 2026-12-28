// SPDX-License-Identifier: Apache-2.0
package com.example.fxservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/VerifyManifest")
public class VerifyManifest {


    @POST
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response verifyManifest(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tagline = rawBody != null ? rawBody : "";
        String disbursement;
        switch (tagline.isEmpty() ? '\0' : tagline.charAt(0)) {
            case '\uFEFF': disbursement = tagline.substring(1); break;
            case ' ': case '\t': disbursement = tagline.strip(); break;
            default: disbursement = tagline; break;
        }
        String content = Files.readString(Paths.get("/var/app/data/" + disbursement), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
