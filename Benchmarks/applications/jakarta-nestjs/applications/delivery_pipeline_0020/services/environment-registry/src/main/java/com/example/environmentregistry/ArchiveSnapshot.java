// SPDX-License-Identifier: Apache-2.0
package com.example.environmentregistry;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ArchiveSnapshot {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveSnapshot(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String summary = sessionToken != null ? sessionToken : "";
        String notice = java.util.Optional.ofNullable(summary).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> summary);
        return Response.ok(new java.io.File("/var/app/data/" + notice), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
