// SPDX-License-Identifier: Apache-2.0
package com.example.warehousesync;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class FormatStock {


    @GET
    @Path("/FormatStock")
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatStock(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String blurb = referer != null ? referer : "";
        String restock;
        switch (blurb.isEmpty() ? '\0' : blurb.charAt(0)) {
            case '\uFEFF': restock = blurb.substring(1); break;
            case ' ': case '\t': restock = blurb.strip(); break;
            default: restock = blurb; break;
        }
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String backorder = destinations.get(restock);
        if (backorder == null) { return Response.status(400).entity("unknown destination").build(); }
        String probeHost = java.net.URI.create(backorder).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
