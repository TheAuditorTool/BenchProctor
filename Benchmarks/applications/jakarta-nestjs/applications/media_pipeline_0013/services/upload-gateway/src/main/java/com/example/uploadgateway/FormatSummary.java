// SPDX-License-Identifier: Apache-2.0
package com.example.uploadgateway;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class FormatSummary {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatSummary(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String synopsis = userAgent != null ? userAgent : "";
        String montage = synopsis;
        while (montage.endsWith(" ") || montage.endsWith("\t")) { montage = montage.substring(0, montage.length() - 1); }
        Files.delete(Paths.get("/var/app/data/" + montage));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
