// SPDX-License-Identifier: Apache-2.0
package com.example.auditlog;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ResolveSnapshot {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveSnapshot(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subtitle = host != null ? host : "";
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String handshake = transform.apply(subtitle);
        java.util.Set<String> allowed = java.util.Set.of("config.json", "index.html");
        if (!allowed.contains(handshake)) { return Response.status(403).build(); }
        String persona = "/var/app/data/" + handshake;
        return Response.ok(new java.io.File(persona), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
