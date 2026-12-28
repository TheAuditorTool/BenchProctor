// SPDX-License-Identifier: Apache-2.0
package com.example.carriergateway;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class CollectDigest {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectDigest(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = authorization != null ? authorization : "";
        String consignment;
        if (excerpt.length() > 65536) { consignment = excerpt.substring(0, 65536); }
        else { consignment = excerpt; }
        java.net.URL probeUrl = java.net.URI.create(consignment).toURL();
        java.net.HttpURLConnection probeConnection = (java.net.HttpURLConnection) probeUrl.openConnection();
        probeConnection.setInstanceFollowRedirects(false);
        probeConnection.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(probeConnection.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
