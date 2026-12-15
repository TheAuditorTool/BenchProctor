// SPDX-License-Identifier: Apache-2.0
package com.example.uploadgateway;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class LoadRecord {


    @GET
    @Path("/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response loadRecord(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String footnote = pathId;
        String montage = footnote.replace("\u0000", "");
        String rendition = montage.matches("^(status|info|list|show)$") ? montage : "status";
        Runtime.getRuntime().exec(new String[]{"sh", "-c", "echo " + rendition}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
