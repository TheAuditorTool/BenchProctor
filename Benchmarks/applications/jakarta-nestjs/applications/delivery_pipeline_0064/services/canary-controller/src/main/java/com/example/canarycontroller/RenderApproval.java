// SPDX-License-Identifier: Apache-2.0
package com.example.canarycontroller;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class RenderApproval {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response renderApproval(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String citation = xCustomHeader != null ? xCustomHeader : "";
        String memo = java.util.Optional.ofNullable(citation).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> citation);
        if (!memo.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { return Response.status(400).build(); }
        return Response.ok("<div>" + memo + "</div>", MediaType.TEXT_HTML).build();
    }
}
