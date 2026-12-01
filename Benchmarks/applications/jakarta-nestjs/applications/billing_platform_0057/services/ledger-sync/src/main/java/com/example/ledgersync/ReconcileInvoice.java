// SPDX-License-Identifier: Apache-2.0
package com.example.ledgersync;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class ReconcileInvoice {


    @GET
    @Path("/ReconcileInvoice")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileInvoice(@Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = java.util.Optional.ofNullable(System.getenv("BILLING_INPUT_0057")).orElse("");
        java.util.function.Supplier<String> valueSupplier = () -> caption.strip();
        String remittance = valueSupplier.get();
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + remittance}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
