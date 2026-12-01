// SPDX-License-Identifier: Apache-2.0
package com.example.ticketrouter;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class BuildRoster {


    @GET
    @Path("/BuildRoster")
    @Produces(MediaType.APPLICATION_JSON)
    public Response buildRoster(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snippet = referer != null ? referer : "";
        java.util.Map.Entry<String,String> entry = java.util.Map.entry(snippet, "body");
        String grievance = entry.getKey();
        String inquiry = grievance.matches("^(plain|markdown|html|text)$") ? grievance : "plain";
        return Response.ok("<div>" + inquiry + "</div>", MediaType.TEXT_HTML).build();
    }
}
