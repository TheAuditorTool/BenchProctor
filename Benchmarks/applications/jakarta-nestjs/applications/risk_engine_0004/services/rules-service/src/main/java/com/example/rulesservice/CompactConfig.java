// SPDX-License-Identifier: Apache-2.0
package com.example.rulesservice;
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
    public Response compactConfig(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = xCustomHeader != null ? xCustomHeader : "";
        String grievance = subtitle.isEmpty() ? "default" : subtitle;
        String verdict = grievance.matches("^(config|data|index|schema)$") ? grievance : "config";
        String content = Files.readString(Paths.get("/var/app/data/" + verdict), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(content.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
