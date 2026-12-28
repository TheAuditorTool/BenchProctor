// SPDX-License-Identifier: Apache-2.0
package com.example.transcodeservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class CompactConfig {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response compactConfig(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = xForwardedFor != null ? xForwardedFor : "";
        String montage;
        switch (remark.isEmpty() ? '\0' : remark.charAt(0)) {
            case '\uFEFF': montage = remark.substring(1); break;
            case ' ': case '\t': montage = remark.strip(); break;
            default: montage = remark; break;
        }
        if (!montage.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        Files.delete(Paths.get("/var/app/data/" + montage));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
