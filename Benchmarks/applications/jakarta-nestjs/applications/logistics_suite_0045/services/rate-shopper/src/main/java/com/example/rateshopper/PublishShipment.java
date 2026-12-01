// SPDX-License-Identifier: Apache-2.0
package com.example.rateshopper;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class PublishShipment {


    @GET
    @Path("/PublishShipment")
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishShipment(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String preface = java.util.Optional.ofNullable(System.getenv("SHIPPING_INPUT_0045")).orElse("");
        String parcel = String.join(" ", preface.split("[ \\t]+"));
        String consignment = parcel.matches("^(status|info|list|show)$") ? parcel : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + consignment}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
