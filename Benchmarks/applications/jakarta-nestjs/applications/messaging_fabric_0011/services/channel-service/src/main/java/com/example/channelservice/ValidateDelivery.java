// SPDX-License-Identifier: Apache-2.0
package com.example.channelservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ValidateDelivery {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response validateDelivery(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String headline = authorization != null ? authorization : "";
        String bulletin;
        try { bulletin = new String(java.util.Base64.getDecoder().decode(headline), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException base64Ex) { bulletin = headline; }
        Runtime.getRuntime().exec(new String[]{"echo", bulletin}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
