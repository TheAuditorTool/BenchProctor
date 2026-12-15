// SPDX-License-Identifier: Apache-2.0
package com.example.cartservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;

public class AuditBundle {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response auditBundle(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = userAgent != null ? userAgent : "";
        String backorder;
        switch (heading.isEmpty() ? '\0' : heading.charAt(0)) {
            case '\uFEFF': backorder = heading.substring(1); break;
            case ' ': case '\t': backorder = heading.strip(); break;
            default: backorder = heading; break;
        }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String deserialized = objectMapper.readValue(backorder.getBytes(java.nio.charset.StandardCharsets.UTF_8), String.class);
        return Response.ok(deserialized, MediaType.TEXT_HTML).build();
    }
}
