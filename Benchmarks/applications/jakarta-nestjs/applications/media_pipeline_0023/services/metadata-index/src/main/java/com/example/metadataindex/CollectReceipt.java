// SPDX-License-Identifier: Apache-2.0
package com.example.metadataindex;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/")
public class CollectReceipt {


    @GET
    @Path("/CollectReceipt/{pathId}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response collectReceipt(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String quotation = pathId;
        java.util.function.Supplier<String> valueSupplier = () -> quotation.strip();
        String montage = valueSupplier.get();
        return Response.ok("<div>" + montage + "</div>", MediaType.TEXT_HTML).build();
    }
}
