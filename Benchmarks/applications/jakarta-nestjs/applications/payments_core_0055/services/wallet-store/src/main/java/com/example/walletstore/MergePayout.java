// SPDX-License-Identifier: Apache-2.0
package com.example.walletstore;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class MergePayout {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergePayout(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = origin != null ? origin : "";
        java.util.Map.Entry<String, Boolean> pair = remark.startsWith("\uFEFF") ? java.util.Map.entry(remark.substring(1), true) : java.util.Map.entry(remark, false);
        String remittance = pair.getValue() ? pair.getKey().strip() : pair.getKey();
        java.util.Map<String, String> destinations = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String disbursement = destinations.get(remittance);
        if (disbursement == null) { return Response.status(400).entity("unknown destination").build(); }
        String probeHost = java.net.URI.create(disbursement).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
