// SPDX-License-Identifier: Apache-2.0
package com.example.templatestore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;

public class RenderReport {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response renderReport(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String blurb = origin != null ? origin : "";
        String wording = blurb.isEmpty() ? "default" : blurb;
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String note = destinations.get(wording);
        if (note == null) { return Response.status(400).entity("unknown destination").build(); }
        String socketRaw = String.valueOf(note);
        String socketHost = socketRaw.contains("://") ? java.net.URI.create(socketRaw).getHost() : socketRaw;
        new Socket(socketHost, 80).close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
