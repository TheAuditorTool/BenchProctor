// SPDX-License-Identifier: Apache-2.0
package com.example.approvalgate;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

public class EnrichHeader {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichHeader(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String footnote = xForwardedFor != null ? xForwardedFor : "";
        String summary = footnote;
        while (summary.endsWith(" ") || summary.endsWith("\t")) { summary = summary.substring(0, summary.length() - 1); }
        if (!summary.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        Files.delete(Paths.get("/var/app/data/" + summary));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
