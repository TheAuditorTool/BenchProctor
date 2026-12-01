// SPDX-License-Identifier: Apache-2.0
package com.example.catalogapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class EnrichReceipt {


    @GET
    @Path("/EnrichReceipt/{pathId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response enrichReceipt(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = pathId;
        String backorder = transcript.replace("\u0000", "");
        Runtime.getRuntime().exec(new String[]{"echo", backorder}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
