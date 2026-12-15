// SPDX-License-Identifier: Apache-2.0
package com.example.featureflags;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class VerifyFlag {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response verifyFlag(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String note = sessionToken != null ? sessionToken : "";
        String persona = note.replace("\u0000", "");
        Runtime.getRuntime().exec(new String[]{"echo", persona}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
