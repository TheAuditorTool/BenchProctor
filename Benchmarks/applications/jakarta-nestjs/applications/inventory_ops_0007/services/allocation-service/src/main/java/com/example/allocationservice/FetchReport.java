// SPDX-License-Identifier: Apache-2.0
package com.example.allocationservice;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class FetchReport {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response fetchReport(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = sessionToken != null ? sessionToken : "";
        String backorder = notice.replace("\u0000", "");
        new ProcessBuilder("echo", backorder).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
