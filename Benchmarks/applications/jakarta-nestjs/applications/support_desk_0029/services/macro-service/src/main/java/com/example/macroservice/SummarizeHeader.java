// SPDX-License-Identifier: Apache-2.0
package com.example.macroservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;

@Path("/")
public class SummarizeHeader {


    @GET
    @Path("/SummarizeHeader")
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeHeader(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = referer != null ? referer : "";
        String inquiry = String.join(" ", transcript.split("[ \\t]+"));
        String grievance = inquiry.matches("^(config|data|index|schema)$") ? inquiry : "config";
        Files.write(Paths.get("/var/uploads/" + grievance), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
