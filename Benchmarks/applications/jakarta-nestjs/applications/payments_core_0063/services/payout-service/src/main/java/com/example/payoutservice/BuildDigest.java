// SPDX-License-Identifier: Apache-2.0
package com.example.payoutservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class BuildDigest {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response buildDigest(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = id != null ? id : "";
        java.util.function.Consumer<String> lengthGuard = s -> { if (s.length() > 65536) throw new IllegalArgumentException("input too long"); };
        java.util.function.Function<String, String> normalizer = s -> s.strip().replaceAll("[ \\t]+", " ");
        lengthGuard.accept(transcript);
        String ledger = normalizer.apply(transcript);
        String probeHost = java.net.URI.create(ledger).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
