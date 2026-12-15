// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class ResolveRecord {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response resolveRecord(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = host != null ? host : "";
        String consignment = java.util.Arrays.stream(phrase.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        try (java.io.InputStream dataIn = new java.io.FileInputStream("/var/app/data/" + consignment)) {
            response.setHeader("X-File-Bytes", String.valueOf(dataIn.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
