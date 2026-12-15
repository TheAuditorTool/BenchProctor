// SPDX-License-Identifier: Apache-2.0
package com.example.shippingapi;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class PublishIndex {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishIndex(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String transcript = java.util.Optional.ofNullable(new java.io.BufferedReader(new java.io.InputStreamReader(java.net.URI.create("https://api.svc.local/data").toURL().openStream())).readLine()).orElse("");
        String parcel;
        try { parcel = String.valueOf(Integer.parseInt(transcript)); }
        catch (NumberFormatException e) { parcel = transcript; }
        String probeHost = java.net.URI.create(parcel).getHost();
        boolean hostReachable = java.net.InetAddress.getByName(probeHost).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(hostReachable));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
