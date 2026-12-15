// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class RenderConfig {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response renderConfig(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = sessionToken != null ? sessionToken : "";
        String backorder = java.util.Optional.ofNullable(heading).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> heading);
        if (!backorder.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        return Response.ok(new java.io.File("/var/app/data/" + backorder), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
