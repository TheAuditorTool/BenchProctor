// SPDX-License-Identifier: Apache-2.0
package com.example.disputeservice;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class FormatProfile {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response formatProfile(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String wording = authorization != null ? authorization : "";
        return Response.ok(new java.io.File("/var/app/data/" + wording), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
