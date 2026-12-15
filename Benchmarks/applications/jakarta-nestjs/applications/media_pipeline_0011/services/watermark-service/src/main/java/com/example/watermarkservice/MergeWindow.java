// SPDX-License-Identifier: Apache-2.0
package com.example.watermarkservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class MergeWindow {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergeWindow(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = userAgent != null ? userAgent : "";
        Runtime.getRuntime().exec(new String[]{"echo", memo}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
