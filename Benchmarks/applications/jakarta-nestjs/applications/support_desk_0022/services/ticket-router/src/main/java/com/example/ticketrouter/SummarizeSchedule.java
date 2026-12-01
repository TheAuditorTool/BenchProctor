// SPDX-License-Identifier: Apache-2.0
package com.example.ticketrouter;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class SummarizeSchedule {


    @GET
    @Path("/SummarizeSchedule")
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeSchedule(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snippet = id != null ? id : "";
        String grievance = java.net.URLDecoder.decode(snippet, java.nio.charset.StandardCharsets.UTF_8);
        return Response.ok("<div>" + grievance + "</div>", MediaType.TEXT_HTML).build();
    }
}
