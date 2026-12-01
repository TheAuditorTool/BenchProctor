// SPDX-License-Identifier: Apache-2.0
package com.example.checkoutgateway;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class SummarizeFulfillment {


    @GET
    @Path("/SummarizeFulfillment")
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeFulfillment(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String summary = referer != null ? referer : "";
        java.util.function.Supplier<String> valueSupplier = () -> summary.strip();
        String voucher = valueSupplier.get();
        return Response.ok("<div>" + voucher + "</div>", MediaType.TEXT_HTML).build();
    }
}
