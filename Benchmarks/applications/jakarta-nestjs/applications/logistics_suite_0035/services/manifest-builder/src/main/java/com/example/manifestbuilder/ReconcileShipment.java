// SPDX-License-Identifier: Apache-2.0
package com.example.manifestbuilder;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Path("/ReconcileShipment")
public class ReconcileShipment {


    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileShipment(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = userAgent != null ? userAgent : "";
        java.util.Map<String, String> options = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        options.putAll(java.util.Map.of("value", phrase));
        String parcel = options.get("value");
        if (!parcel.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + parcel), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
