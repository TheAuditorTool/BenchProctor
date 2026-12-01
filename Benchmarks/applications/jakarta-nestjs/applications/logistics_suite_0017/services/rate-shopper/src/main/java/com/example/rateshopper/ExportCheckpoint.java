// SPDX-License-Identifier: Apache-2.0
package com.example.rateshopper;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@Path("/")
public class ExportCheckpoint {


    @POST
    @Path("/ExportCheckpoint")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response exportCheckpoint(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = rawBody != null ? rawBody : "";
        java.util.function.Supplier<String> valueSupplier = () -> heading.strip();
        String parcel = valueSupplier.get();
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + parcel}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
